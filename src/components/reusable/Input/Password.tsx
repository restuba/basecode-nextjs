'use client';

import React, { forwardRef, useState, useCallback } from 'react';

import cn from '@helpers/cn';

import { PasswordProps, InputSize, InputVariant, InputStatus } from './interface';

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

const EyeIcon: React.FC = () => (
  <svg viewBox="64 64 896 896" width="16" height="16" fill="currentColor">
    <path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 000 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5zM512 766c-161.3 0-279.4-81.8-362.7-254C232.6 339.8 350.7 258 512 258c161.3 0 279.4 81.8 362.7 254C791.5 684.2 673.4 766 512 766zm-4-430c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm0 288c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z" />
  </svg>
);

const EyeInvisibleIcon: React.FC = () => (
  <svg viewBox="64 64 896 896" width="16" height="16" fill="currentColor">
    <path d="M942.2 486.2Q889.47 375.11 816.7 305l-50.88 50.88C807.31 395.53 843.45 447.4 874.7 512 791.5 684.2 673.4 766 512 766q-72.67 0-133.87-22.38L323 798.75Q408 838 512 838q288.3 0 430.2-300.3a60.29 60.29 0 000-51.5zm-63.57-320.64L836 122.88a8 8 0 00-11.32 0L715.31 232.2Q624.86 186 512 186q-288.3 0-430.2 300.3a60.3 60.3 0 000 51.5q56.69 119.4 136.5 191.41L112.48 835a8 8 0 000 11.31L155.17 889a8 8 0 0011.31 0l712.15-712.12a8 8 0 000-11.32zM149.3 512C232.6 339.8 350.7 258 512 258c54.54 0 104.13 9.36 149.12 28.39l-70.3 70.3a176 176 0 00-238.13 238.13l-83.42 83.42C223.1 637.49 183.3 582.28 149.3 512zm246.7 0a112.11 112.11 0 01146.2-106.69L401.31 546.2A112 112 0 01396 512z" />
    <path d="M508 624c-3.46 0-6.87-.16-10.25-.47l-52.82 52.82a176.09 176.09 0 00227.42-227.42l-52.82 52.82c.31 3.38.47 6.79.47 10.25a111.94 111.94 0 01-112 112z" />
  </svg>
);

export const Password = forwardRef<HTMLInputElement, PasswordProps>(
  (
    {
      iconRender,
      visibilityToggle = true,
      allowClear = false,
      prefix,
      status,
      size = 'middle',
      suffix,
      variant = 'outlined',
      className,
      disabled,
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
    const [internalVisible, setInternalVisible] = useState(false);

    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const isVisibilityControlled = typeof visibilityToggle === 'object' && visibilityToggle.visible !== undefined;
    const visible = isVisibilityControlled ? (visibilityToggle as { visible: boolean }).visible : internalVisible;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [isControlled, onChange]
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

    const toggleVisibility = useCallback(() => {
      const newVisible = !visible;
      if (!isVisibilityControlled) {
        setInternalVisible(newVisible);
      }
      if (typeof visibilityToggle === 'object' && visibilityToggle.onVisibleChange) {
        visibilityToggle.onVisibleChange(newVisible);
      }
    }, [visible, isVisibilityControlled, visibilityToggle]);

    const showClearIcon = allowClear && value && !disabled;
    const showToggle = visibilityToggle !== false;

    const toggleIcon = iconRender ? iconRender(visible) : visible ? <EyeIcon /> : <EyeInvisibleIcon />;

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
          type={visible ? 'text' : 'password'}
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
        {showToggle && (
          <button type="button" onClick={toggleVisibility} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            {toggleIcon}
          </button>
        )}
        {suffix && <span className="text-gray-400 flex-shrink-0">{suffix}</span>}
      </div>
    );
  }
);

Password.displayName = 'Password';
