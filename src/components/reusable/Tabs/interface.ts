import type { ReactNode } from 'react';

export type TabVariant = 'standard' | 'scrollable' | 'fullWidth';
export type IconPosition = 'start' | 'end' | 'top' | 'bottom';

export interface TabItem {
  value: string;
  label?: ReactNode;
  icon?: ReactNode;
  iconPosition?: IconPosition;
  disabled?: boolean;
}

export interface TabPanelProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export interface TabsProps {
  /** Current active value (controlled) */
  value?: string;
  /** Default value (uncontrolled) */
  defaultValue?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Tab items definition */
  items: TabItem[];
  /** Tab variant */
  variant?: TabVariant;
  /** Allow scroll buttons on mobile (only for variant="scrollable") */
  allowScrollButtonsMobile?: boolean;
  /** Center tabs (only for variant="standard") */
  centered?: boolean;
  /** className applies to the tab bar only */
  className?: string;
  /** TabPanel children */
  children?: ReactNode;
}
