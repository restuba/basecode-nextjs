'use client';

import React, { forwardRef, useState, useCallback, useMemo } from 'react';

import cn from '@helpers/cn';

import { InputProps, InputSize, InputVariant, InputStatus } from './interface';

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
  error: 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500',
  warning: 'border-yellow-500 dark:border-yellow-500 focus:border-yellow-500 focus:ring-yellow-500'
};

const ClearIcon: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button type="button" onClick={onClick} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
    <svg viewBox="64 64 896 896" width="14" height="14" fill="currentColor">
      <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm165.4 618.2l-66-.3L512 563.4l-99.3 118.4-66.1.3c-4.4 0-8-3.5-8-8 0-1.9.7-3.7 1.9-5.2l130.1-155L340.5 359a8.32 8.32 0 01-1.9-5.2c0-4.4 3.6-8 8-8l66.1.3L512 464.6l99.3-118.4 66-.3c4.4 0 8 3.5 8 8 0 1.9-.7 3.7-1.9 5.2L553.5 514l130 155c1.2 1.5 1.9 3.3 1.9 5.2 0 4.4-3.6 8-8 8z" />
    </svg>
  </button>
);

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      allowClear = false,
      count,
      prefix,
      showCount = false,
      status,
      size = 'middle',
      suffix,
      variant = 'outlined',
      className,
      disabled,
      maxLength,
      value: controlledValue,
      defaultValue,
      onChange,
      onPressEnter,
      onClear,
      onKeyDown,
      ...rest
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;

        if (count?.exceedFormatter && count.max && newValue.length > count.max) {
          e.target.value = count.exceedFormatter(newValue, { max: count.max });
        }

        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [isControlled, onChange, count]
    );

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
          onPressEnter?.(e);
        }
        onKeyDown?.(e);
      },
      [onPressEnter, onKeyDown]
    );

    const handleClear = useCallback(() => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
      const event = {
        target: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
    }, [isControlled, onChange, onClear]);

    const showClearIcon = allowClear && value && !disabled;
    const clearIcon = typeof allowClear === 'object' ? allowClear.clearIcon : <ClearIcon onClick={handleClear} />;

    const countDisplay = useMemo(() => {
      if (!showCount && !count?.show) return null;

      const currentCount = count?.strategy ? count.strategy(String(value)) : String(value).length;
      const max = count?.max || maxLength;

      if (typeof showCount === 'object' && showCount.formatter) {
        return showCount.formatter({ value: String(value), count: currentCount, maxLength: max });
      }

      if (typeof count?.show === 'function') {
        return count.show({ value: String(value), count: currentCount, maxLength: max });
      }

      return max ? `${currentCount}/${max}` : currentCount;
    }, [showCount, count, value, maxLength]);

    const hasAddon = prefix || suffix || showClearIcon || countDisplay;

    const inputElement = (
      <input
        ref={ref}
        disabled={disabled}
        maxLength={maxLength}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500',
          'focus:outline-none',
          disabled && 'cursor-not-allowed opacity-50',
          !hasAddon && sizeClasses[size],
          !hasAddon && variantClasses[variant],
          !hasAddon && status && statusClasses[status],
          !hasAddon && !status && variant === 'outlined' && 'focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
          !hasAddon && className
        )}
        {...rest}
      />
    );

    if (!hasAddon) {
      return inputElement;
    }

    return (
      <div
        className={cn(
          'flex items-center gap-2',
          sizeClasses[size],
          variantClasses[variant],
          status && statusClasses[status],
          !status && variant === 'outlined' && 'focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        {prefix && <span className="text-gray-400 flex-shrink-0">{prefix}</span>}
        <input
          ref={ref}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="flex-1 w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
          {...rest}
        />
        {showClearIcon &&
          (typeof allowClear === 'object' ? (
            <span onClick={handleClear} className="cursor-pointer">
              {clearIcon}
            </span>
          ) : (
            <ClearIcon onClick={handleClear} />
          ))}
        {countDisplay && <span className="text-gray-400 text-xs flex-shrink-0">{countDisplay}</span>}
        {suffix && <span className="text-gray-400 flex-shrink-0">{suffix}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
