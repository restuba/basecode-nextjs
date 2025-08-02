import React from 'react';

import CollapsePanel from './CollapsePanel';
import useCollapse from './hooks/useCollapse';
import useCollapseItems from './hooks/useCollapseItems';
import { CollapseProps } from './interface';

const Collapse = React.forwardRef<HTMLDivElement, CollapseProps>((props, ref) => {
  const { children } = props;
  const { activeKey, onItemClick } = useCollapse(props);

  // ======================== Children ========================
  const mergedChildren = useCollapseItems(children, {
    activeKey,
    onItemClick
  });

  // ======================== Render ========================
  return <div ref={ref}>{mergedChildren}</div>;
});

Collapse.displayName = 'Collapse';

export default Object.assign(Collapse, {
  Panel: CollapsePanel
});
