export interface ICollapse {
  children: React.ReactNode;
  panelKey: string;
  header: string | React.ReactNode;
  isActive?: boolean;
  onClickPanel?: () => void;
}
