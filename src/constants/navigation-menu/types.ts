import Icons from '@components/reusable/Icons';

export type NavItem = {
  title: string;
  href?: string;
  disabled?: boolean;
  external?: boolean;
  icon?: keyof typeof Icons;
  label?: string;
};

export type MainMenuItem = NavItem;

export type SideMenuItem = NavItem & {
  items: SideMenuItem[];
};
