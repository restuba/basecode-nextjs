import React from 'react';

export interface AccordionProps {
  defaultActiveKey?: React.Key[];
  accordion?: boolean;
  expandIcon?: (prop: object) => React.ReactNode;
  children?: React.ReactNode;
}

export interface AccordionPanelProps extends React.DOMAttributes<HTMLDivElement> {
  panelKey: string;
  header: string | React.ReactNode;
  isActive?: boolean;
  onItemClick?: (panelKey: string | number) => void;
}
