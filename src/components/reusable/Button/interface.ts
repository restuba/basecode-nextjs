import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonType = 'primary' | 'default' | 'dashed' | 'text' | 'link';
export type ButtonVariant = 'solid' | 'outlined' | 'filled' | 'text' | 'link';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonShape = 'default' | 'circle' | 'round';
export type ButtonColor = 'primary' | 'danger' | 'default';
export type IconPlacement = 'start' | 'end';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'color'> {
  /** Visual type — maps to variant presets (like Ant Design) */
  btnType?: ButtonType;
  /** Fine-grained variant control (overrides btnType mapping) */
  variant?: ButtonVariant;
  /** Color theme */
  color?: ButtonColor;
  /** Size */
  size?: ButtonSize;
  /** Shape */
  shape?: ButtonShape;
  /** Icon element */
  icon?: ReactNode;
  /** Icon placement */
  iconPlacement?: IconPlacement;
  /** Loading state — shows spinner, disables interaction */
  loading?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Block — full width */
  block?: boolean;
  /** HTML button type */
  htmlType?: 'button' | 'submit' | 'reset';
  /** Additional class names */
  className?: string;
  /** Children */
  children?: ReactNode;
}
