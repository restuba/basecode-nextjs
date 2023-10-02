import React, { ReactElement } from 'react';

import { CollapsePanelProps } from '../interface';

type Props = Pick<CollapsePanelProps, 'onItemClick'> & {
  activeKey: React.Key[];
};

const getNewChild = (child: React.ReactElement<CollapsePanelProps>, index: number, props: Props) => {
  const { activeKey, onItemClick } = props;
  const { header, panelKey } = child.props;
  const key = panelKey || String(index);
  const childProps = {
    key,
    panelKey: key,
    isActive: activeKey.includes(key),
    header,
    onItemClick
  };

  return React.cloneElement(child, childProps);
};

const toArray = (children: React.ReactNode) => {
  return React.Children.toArray(children);
};

const useCollapseItems = (rawChildren?: React.ReactNode, props?: Props): React.ReactElement<CollapsePanelProps>[] => {
  return toArray(rawChildren).map((child, index) => getNewChild(child as ReactElement, index + 1, props as Props));
};

export default useCollapseItems;
