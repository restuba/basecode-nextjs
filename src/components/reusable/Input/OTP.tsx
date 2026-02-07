'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';

import cn from '@helpers/cn';

import { OTPProps, InputSize, InputVariant, InputStatus } from './interface';

const sizeClasses: Record<InputSize, string> = {
  large: 'w-12 h-12 text-lg',
  middle: 'w-10 h-10 text-base',
  small: 'w-8 h-8 text-sm'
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

export const OTP: React.FC<OTPProps> = ({
  defaultValue = '',
  disabled = false,
  formatter,
  mask = false,
  length = 6,
  status,
  size = 'middle',
  variant = 'outlined',
  value: controlledValue,
  onChange,
  onInput,
  className
}) => {
  const [internalValues, setInternalValues] = useState<string[]>(() => {
    const initial = defaultValue.split('').slice(0, length);
    return [...initial, ...Array(length - initial.length).fill('')];
  });

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const isControlled = controlledValue !== undefined;

  const values = isControlled ? controlledValue.split('').slice(0, length).concat(Array(length).fill('')).slice(0, length) : internalValues;

  useEffect(() => {
    if (isControlled) {
      const newValues = controlledValue.split('').slice(0, length);
      setInternalValues([...newValues, ...Array(length - newValues.length).fill('')]);
    }
  }, [controlledValue, isControlled, length]);

  const focusInput = useCallback(
    (index: number) => {
      if (index >= 0 && index < length) {
        inputRefs.current[index]?.focus();
      }
    },
    [length]
  );

  const handleChange = useCallback(
    (index: number, inputValue: string) => {
      const char = inputValue.slice(-1);

      const newValues = [...values];
      newValues[index] = char;

      if (!isControlled) {
        setInternalValues(newValues);
      }

      onInput?.(newValues);

      const fullValue = newValues.join('');
      if (fullValue.length === length && !newValues.includes('')) {
        onChange?.(fullValue);
      }

      if (char && index < length - 1) {
        focusInput(index + 1);
      }
    },
    [values, isControlled, length, onChange, onInput, focusInput]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace') {
        if (!values[index] && index > 0) {
          focusInput(index - 1);
        }
        const newValues = [...values];
        newValues[index] = '';
        if (!isControlled) {
          setInternalValues(newValues);
        }
        onInput?.(newValues);
      } else if (e.key === 'ArrowLeft' && index > 0) {
        focusInput(index - 1);
      } else if (e.key === 'ArrowRight' && index < length - 1) {
        focusInput(index + 1);
      }
    },
    [values, isControlled, length, focusInput, onInput]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').slice(0, length);
      const newValues = pastedData.split('').concat(Array(length).fill('')).slice(0, length);

      if (!isControlled) {
        setInternalValues(newValues);
      }

      onInput?.(newValues);

      const fullValue = newValues.join('');
      if (fullValue.length === length && !newValues.includes('')) {
        onChange?.(fullValue);
      }

      focusInput(Math.min(pastedData.length, length - 1));
    },
    [isControlled, length, onChange, onInput, focusInput]
  );

  const getDisplayValue = (val: string) => {
    if (!val) return '';
    if (mask === true) return '•';
    if (typeof mask === 'string') return mask;
    if (formatter) return formatter(val);
    return val;
  };

  return (
    <div className={cn('flex gap-2', className)}>
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={el => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          disabled={disabled}
          value={getDisplayValue(values[index])}
          onChange={e => handleChange(index, e.target.value)}
          onKeyDown={e => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={cn(
            'text-center outline-none text-gray-900 dark:text-gray-100',
            'focus:outline-none',
            sizeClasses[size],
            variantClasses[variant],
            status && statusClasses[status],
            !status && variant === 'outlined' && 'focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        />
      ))}
    </div>
  );
};

OTP.displayName = 'OTP';
