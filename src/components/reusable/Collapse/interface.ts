export interface ICollapse {
  children?: React.ReactNode;
  panelKey: string;
  activeKey?: boolean;
  header?: string | React.ReactNode;
  onChange?: (key: React.Key) => void;
}
