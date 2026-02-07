import React from 'react';

export type InputSize = 'large' | 'middle' | 'small';
export type InputVariant = 'outlined' | 'borderless' | 'filled' | 'underlined';
export type InputStatus = 'error' | 'warning';

export interface CountConfig {
  max?: number;
  strategy?: (value: string) => number;
  show?: boolean | ((args: { value: string; count: number; maxLength?: number }) => React.ReactNode);
  exceedFormatter?: (value: string, config: { max: number }) => string;
}

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** If allow to remove input content with clear icon */
  allowClear?: boolean | { clearIcon: React.ReactNode };
  /** Character count config */
  count?: CountConfig;
  /** The prefix icon for the Input */
  prefix?: React.ReactNode;
  /** Whether to show character count */
  showCount?: boolean | { formatter: (info: { value: string; count: number; maxLength?: number }) => React.ReactNode };
  /** Set validation status */
  status?: InputStatus;
  /** The size of the input box */
  size?: InputSize;
  /** The suffix icon for the Input */
  suffix?: React.ReactNode;
  /** Variants of Input */
  variant?: InputVariant;
  /** Callback when user input */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** The callback function that is triggered when Enter key is pressed */
  onPressEnter?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Callback when click the clear button */
  onClear?: () => void;
}

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'prefix'> {
  /** Height auto size feature */
  autoSize?: boolean | { minRows?: number; maxRows?: number };
  /** If allow to remove input content with clear icon */
  allowClear?: boolean | { clearIcon: React.ReactNode };
  /** Character count config */
  count?: CountConfig;
  /** Whether to show character count */
  showCount?: boolean | { formatter: (info: { value: string; count: number; maxLength?: number }) => React.ReactNode };
  /** Set validation status */
  status?: InputStatus;
  /** The size of the input box */
  size?: InputSize;
  /** Variants of Input */
  variant?: InputVariant;
  /** Callback when user input */
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  /** The callback function that is triggered when Enter key is pressed */
  onPressEnter?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  /** Callback when click the clear button */
  onClear?: () => void;
}

export interface SearchProps extends InputProps {
  /** Whether to show enter button */
  enterButton?: React.ReactNode | boolean;
  /** Search box with loading */
  loading?: boolean;
  /** The callback function triggered when search */
  onSearch?: (value: string, event?: React.MouseEvent | React.KeyboardEvent, info?: { source: 'input' | 'clear' }) => void;
}

export interface PasswordProps extends InputProps {
  /** Custom toggle button */
  iconRender?: (visible: boolean) => React.ReactNode;
  /** Whether show toggle button or control password visible */
  visibilityToggle?: boolean | { visible?: boolean; onVisibleChange?: (visible: boolean) => void };
}

export interface OTPProps {
  /** Default value */
  defaultValue?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Format display */
  formatter?: (value: string) => string;
  /** Custom display mask */
  mask?: boolean | string;
  /** The number of input elements */
  length?: number;
  /** Set validation status */
  status?: InputStatus;
  /** The size of the input box */
  size?: InputSize;
  /** Variants of Input */
  variant?: InputVariant;
  /** The input content value */
  value?: string;
  /** Trigger when all the fields are filled */
  onChange?: (value: string) => void;
  /** Trigger when the input value changes */
  onInput?: (value: string[]) => void;
  /** Additional class name */
  className?: string;
}
