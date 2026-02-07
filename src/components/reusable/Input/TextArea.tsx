'use client';

import React, { forwardRef, useState, useCallback, useMemo, useEffect, useRef } from 'react';

import cn from '@helpers/cn';

import { TextAreaProps, InputSize, InputVariant, InputStatus } from './interface';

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

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      autoSize = false,
      allowClear = false,
      count,
      showCount = false,
      status,
      size = 'middle',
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
      rows = 4,
      ...rest
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    // Auto size logic
    useEffect(() => {
      if (!autoSize || !textareaRef.current) return;

      const textarea = textareaRef.current;
      textarea.style.height = 'auto';

      const computed = window.getComputedStyle(textarea);
      const lineHeight = parseInt(computed.lineHeight) || 20;

      let minHeight = 0;
      let maxHeight = Infinity;

      if (typeof autoSize === 'object') {
        if (autoSize.minRows) {
          minHeight = autoSize.minRows * lineHeight;
        }
        if (autoSize.maxRows) {
          maxHeight = autoSize.maxRows * lineHeight;
        }
      }

      const newHeight = Math.min(Math.max(textarea.scrollHeight, minHeight), maxHeight);
      textarea.style.height = `${newHeight}px`;
    }, [value, autoSize]);

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [isControlled, onChange]
    );

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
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
      } as React.ChangeEvent<HTMLTextAreaElement>;
      onChange?.(event);
    }, [isControlled, onChange, onClear]);

    const countDisplay = useMemo(() => {
      if (!showCount && !count?.show) return null;

      const currentCount = count?.strategy ? count.strategy(String(value)) : String(value).length;
      const max = count?.max || maxLength;

      if (typeof showCount === 'object' && showCount.formatter) {
        return showCount.formatter({ value: String(value), count: currentCount, maxLength: max });
      }

      return max ? `${currentCount}/${max}` : currentCount;
    }, [showCount, count, value, maxLength]);

    const setRefs = useCallback(
      (node: HTMLTextAreaElement | null) => {
        textareaRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    return (
      <div className="relative">
        <textarea
          ref={setRefs}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          rows={autoSize ? 1 : rows}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className={cn(
            'w-full outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none',
            'focus:outline-none',
            sizeClasses[size],
            variantClasses[variant],
            status && statusClasses[status],
            !status && variant === 'outlined' && 'focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...rest}
        />
        {(countDisplay || allowClear) && (
          <div className="absolute bottom-2 right-2 flex items-center gap-2">
            {allowClear && value && !disabled && (
              <button type="button" onClick={handleClear} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <svg viewBox="64 64 896 896" width="14" height="14" fill="currentColor">
                  <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm165.4 618.2l-66-.3L512 563.4l-99.3 118.4-66.1.3c-4.4 0-8-3.5-8-8 0-1.9.7-3.7 1.9-5.2l130.1-155L340.5 359a8.32 8.32 0 01-1.9-5.2c0-4.4 3.6-8 8-8l66.1.3L512 464.6l99.3-118.4 66-.3c4.4 0 8 3.5 8 8 0 1.9-.7 3.7-1.9 5.2L553.5 514l130 155c1.2 1.5 1.9 3.3 1.9 5.2 0 4.4-3.6 8-8 8z" />
                </svg>
              </button>
            )}
            {countDisplay && <span className="text-gray-400 text-xs">{countDisplay}</span>}
          </div>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';
