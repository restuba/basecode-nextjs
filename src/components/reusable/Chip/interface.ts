import type { MouseEvent, ReactNode } from 'react';

export type ChipVariant = 'filled' | 'outlined';
export type ChipSize = 'small' | 'medium';
export type ChipColor = 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info';

export interface ChipProps {
  /** Chip label text */
  label: ReactNode;
  /** Chip variant */
  variant?: ChipVariant;
  /** Chip size */
  size?: ChipSize;
  /** Chip color */
  color?: ChipColor;
  /** Icon displayed before the label */
  icon?: ReactNode;
  /** Avatar element displayed before the label (takes priority over icon) */
  avatar?: ReactNode;
  /** If provided, shows a delete icon and calls this on click */
  onDelete?: () => void;
  /** Click handler — makes chip clickable */
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Inline style — useful for dynamic colors from backend */
  style?: React.CSSProperties;
  /** Additional className */
  className?: string;
}
