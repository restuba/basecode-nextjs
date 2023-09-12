import React from 'react';

export interface CollapseProps {
  defaultActiveKey?: React.Key[];
  accordion?: boolean;
  expandIcon?: (prop: object) => React.ReactNode;
  children?: React.ReactNode;
}

export interface CollapsePanelProps extends React.DOMAttributes<HTMLDivElement> {
  panelKey: string;
  header: string | React.ReactNode;
  isActive?: boolean;
  onItemClick?: (panelKey: string | number) => void;
}
