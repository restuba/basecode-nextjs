import React from 'react';

export interface CollapseProps {
  defaultActiveKey?: React.Key[];
  accordion?: boolean;
  expandIcon?: (prop: object) => React.ReactNode;
  children?: React.ReactNode;
}

export interface CollapsePanelProps extends Pick<React.HTMLAttributes<HTMLDivElement>, 'className'> {
  panelKey?: string;
  header?: string | React.ReactNode;
  isActive?: boolean;
  onItemClick?: (panelKey: string | number) => void;
  children?: React.ReactNode;
}
