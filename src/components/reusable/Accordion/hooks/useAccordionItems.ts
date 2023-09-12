import React, { ReactElement } from 'react';

import { AccordionPanelProps } from '../interface';

type Props = Pick<AccordionPanelProps, 'onItemClick'> & {
  activeKey: React.Key[];
};

const getNewChild = (child: React.ReactElement<AccordionPanelProps>, index: number, props: Props) => {
  const { activeKey, onItemClick } = props;
  const { header, panelKey } = child.props;
  const childProps = {
    key: panelKey,
    panelKey,
    isActive: activeKey.includes(panelKey),
    header,
    onItemClick
  };

  return React.cloneElement(child, childProps);
};

const toArray = (children: React.ReactNode) => {
  return React.Children.toArray(children);
};

const useAccordionItems = (rawChildren?: React.ReactNode, props?: Props): React.ReactElement<AccordionPanelProps>[] => {
  return toArray(rawChildren).map((child, index) => getNewChild(child as ReactElement, index, props as Props));
};

export default useAccordionItems;
