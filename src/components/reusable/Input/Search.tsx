'use client';

import React, { forwardRef, useState, useCallback } from 'react';

import cn from '@helpers/cn';

import { SearchProps, InputSize, InputVariant, InputStatus } from './interface';

const sizeClasses: Record<InputSize, string> = {
  large: 'px-4 py-3 text-base',
  middle: 'px-3 py-2 text-sm',
  small: 'px-2 py-1 text-sm'
};

const variantClasses: Record<InputVariant, string> = {
  outlined: 'border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-900',
  borderless: 'border-0 bg-transparent',
  filled: 'border-0 bg-gray-100 dark:bg-gray-800 rounded-md',
  underlined: 'border-0 border-b-2 border-gray-300 dark:border-gray-600 rounded-none bg-transparent'
};

const statusClasses: Record<InputStatus, string> = {
  error: 'border-red-500 dark:border-red-500',
  warning: 'border-yellow-500 dark:border-yellow-500'
};

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="64 64 896 896" width="16" height="16" fill="currentColor" className={className}>
    <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0011.6 0l43.6-43.5a8.2 8.2 0 000-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z" />
  </svg>
);

const LoadingIcon: React.FC = () => (
  <svg className="animate-spin" viewBox="0 0 1024 1024" width="16" height="16" fill="currentColor">
    <path d="M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z" />
  </svg>
);

export const Search = forwardRef<HTMLInputElement, SearchProps>(
  (
    {
      enterButton = false,
      loading = false,
      onSearch,
      allowClear = false,
      status,
      size = 'middle',
      variant = 'outlined',
      className,
      disabled,
      value: controlledValue,
      defaultValue,
      onChange,
      onPressEnter,
      onClear,
      onKeyDown,
      // Filter out props that shouldn't go to input
      prefix: _prefix,
      suffix: _suffix,
      showCount: _showCount,
      count: _count,
      ...rest
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [isControlled, onChange]
    );

    const handleSearch = useCallback(
      (e?: React.MouseEvent | React.KeyboardEvent) => {
        if (loading || disabled) return;
        onSearch?.(String(value), e, { source: 'input' });
      },
      [value, loading, disabled, onSearch]
    );

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
          handleSearch(e);
          onPressEnter?.(e);
        }
        onKeyDown?.(e);
      },
      [handleSearch, onPressEnter, onKeyDown]
    );

    const handleClear = useCallback(() => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
      onSearch?.('', undefined, { source: 'clear' });
      const event = {
        target: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
    }, [isControlled, onChange, onClear, onSearch]);

    const showClearIcon = allowClear && value && !disabled;

    const buttonContent = enterButton === true ? loading ? <LoadingIcon /> : <SearchIcon /> : enterButton || (loading ? <LoadingIcon /> : <SearchIcon />);

    return (
      <div className={cn('flex', className)}>
        <div
          className={cn(
            'flex-1 flex items-center gap-2',
            sizeClasses[size],
            variantClasses[variant],
            status && statusClasses[status],
            !status && variant === 'outlined' && 'focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500',
            disabled && 'cursor-not-allowed opacity-50',
            enterButton && 'rounded-r-none'
          )}
        >
          <input
            ref={ref}
            disabled={disabled}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="flex-1 w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            {...rest}
          />
          {showClearIcon && (
            <button type="button" onClick={handleClear} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <svg viewBox="64 64 896 896" width="14" height="14" fill="currentColor">
                <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm165.4 618.2l-66-.3L512 563.4l-99.3 118.4-66.1.3c-4.4 0-8-3.5-8-8 0-1.9.7-3.7 1.9-5.2l130.1-155L340.5 359a8.32 8.32 0 01-1.9-5.2c0-4.4 3.6-8 8-8l66.1.3L512 464.6l99.3-118.4 66-.3c4.4 0 8 3.5 8 8 0 1.9-.7 3.7-1.9 5.2L553.5 514l130 155c1.2 1.5 1.9 3.3 1.9 5.2 0 4.4-3.6 8-8 8z" />
              </svg>
            </button>
          )}
          {!enterButton && (
            <button type="button" onClick={handleSearch} disabled={disabled || loading} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              {loading ? <LoadingIcon /> : <SearchIcon />}
            </button>
          )}
        </div>
        {enterButton && (
          <button
            type="button"
            onClick={handleSearch}
            disabled={disabled || loading}
            className={cn(
              'flex items-center justify-center px-4 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed',
              size === 'large' && 'py-3',
              size === 'middle' && 'py-2',
              size === 'small' && 'py-1'
            )}
          >
            {buttonContent}
          </button>
        )}
      </div>
    );
  }
);

Search.displayName = 'Search';
