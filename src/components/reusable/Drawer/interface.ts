import type { ReactNode } from 'react';

export type MenuKind = 'page' | 'group';

export interface MenuPageItem {
  kind: 'page';
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface MenuGroupItem {
  kind: 'group';
  label: string;
  children: MenuItem[];
}

export type MenuItem = MenuPageItem | MenuGroupItem;

export interface DrawerProps {
  expanded: boolean;
  onToggle: () => void;
  onCollapse: () => void;
  isMobile: boolean;
  items: MenuItem[];
  title?: ReactNode;
  footer?: ReactNode;
}
