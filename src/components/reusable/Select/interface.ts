import type { ReactNode } from 'react';

export type SelectSize = 'small' | 'medium' | 'large';
export type SelectVariant = 'outlined' | 'filled' | 'borderless';
export type SelectStatus = 'error' | 'warning' | undefined;
export type SelectMode = 'single' | 'multiple' | 'tags';

export interface OptionType {
  label: ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface SelectProps {
  /** Options list */
  options?: OptionType[];
  /** Controlled value */
  value?: string | number | (string | number)[];
  /** Default value (uncontrolled) */
  defaultValue?: string | number | (string | number)[];
  /** Change handler */
  onChange?: (value: string | number | (string | number)[]) => void;
  /** Placeholder */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Allow clear */
  allowClear?: boolean;
  /** Show search input */
  showSearch?: boolean;
  /** Filter option function */
  filterOption?: boolean | ((inputValue: string, option: OptionType) => boolean);
  /** Not found content */
  notFoundContent?: ReactNode;
  /** Size */
  size?: SelectSize;
  /** Variant */
  variant?: SelectVariant;
  /** Status */
  status?: SelectStatus;
  /** Mode — single, multiple, or tags */
  mode?: SelectMode;
  /** Max tag count (for multiple/tags) */
  maxTagCount?: number;
  /** Additional className */
  className?: string;
  /** Dropdown className */
  dropdownClassName?: string;
  /** Open state (controlled) */
  open?: boolean;
  /** Dropdown visibility change */
  onDropdownVisibleChange?: (open: boolean) => void;
  /** Search handler */
  onSearch?: (value: string) => void;
  /** Clear handler */
  onClear?: () => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Focus handler */
  onFocus?: () => void;
  /** Popup placement */
  placement?: 'bottomLeft' | 'topLeft';
  /** Id */
  id?: string;
}

export interface SelectRef {
  focus: () => void;
  blur: () => void;
}
