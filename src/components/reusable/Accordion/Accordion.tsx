/* eslint-disable react/display-name */
import React from 'react';

import AccordionPanel from './AccordionPanel';
import useAccordion from './hooks/useAccordion';
import useAccordionItems from './hooks/useAccordionItems';
import { AccordionProps } from './interface';

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>((props, ref) => {
  const { children } = props;
  const { activeKey, onItemClick } = useAccordion(props);

  // ======================== Children ========================
  const mergedChildren = useAccordionItems(children, {
    activeKey,
    onItemClick
  });

  // ======================== Render ========================
  return <div ref={ref}>{mergedChildren}</div>;
});

export default Object.assign(Accordion, {
  Panel: AccordionPanel
});
