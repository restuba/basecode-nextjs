import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeColor = 'primary' | 'red' | 'blue' | 'green' | 'yellow' | 'orange' | 'purple' | 'pink' | 'gray';

export type BadgeSize = 'small' | 'default';

export type SlotProps = HTMLAttributes<HTMLElement>;

export interface BadgeSlotProps {
  /** Props for the outermost wrapper element */
  root?: SlotProps;
  /** Props for the badge indicator (count/dot) */
  badge?: SlotProps;
}

export interface BadgeProps {
  /** Number to show in badge */
  count?: ReactNode;
  /** Max count to show (shows {overflowCount}+ when exceeded) */
  overflowCount?: number;
  /** Whether to show badge when count is zero */
  showZero?: boolean;
  /** Show as a dot without number */
  dot?: boolean;
  /** Preset color */
  color?: BadgeColor;
  /** Size */
  size?: BadgeSize;
  /** Offset [right, top] in px */
  offset?: [number, number];
  /** Slot props for internal elements */
  slotProps?: BadgeSlotProps;
  /** Children — badge wraps this element. If omitted, badge renders standalone */
  children?: ReactNode;
  /** Title attribute */
  title?: string;
  /** Legacy: rendered content inside the badge when used without count/dot — matches the previous shine-animation Badge */
  effect?: boolean;
  /** Legacy className support */
  className?: string;
  /** Legacy style support */
  style?: React.CSSProperties;
  /** Legacy id support */
  id?: string;
}

export interface RibbonProps {
  /** Ribbon text */
  text: ReactNode;
  /** Ribbon color */
  color?: BadgeColor;
  /** Placement */
  placement?: 'start' | 'end';
  /** Children to wrap */
  children: ReactNode;
  /** Slot props for internal elements */
  slotProps?: {
    root?: SlotProps;
    ribbon?: SlotProps;
  };
}
