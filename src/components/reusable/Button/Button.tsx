'use client';

import { forwardRef } from 'react';

import cn from '@helpers/cn';

import type { ButtonColor, ButtonProps, ButtonShape, ButtonSize, ButtonType, ButtonVariant } from './interface';

// ─── Spinner ───

function Spinner({ size }: { size: ButtonSize }) {
  const sizeMap: Record<ButtonSize, string> = {
    small: 'h-3 w-3',
    medium: 'h-4 w-4',
    large: 'h-5 w-5'
  };
  return (
    <svg className={`${sizeMap[size]} animate-spin`} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ─── Style builders ───

function getSizeClasses(size: ButtonSize, shape: ButtonShape): string {
  if (shape === 'circle') {
    const map: Record<ButtonSize, string> = {
      small: 'h-8 w-8 text-sm',
      medium: 'h-10 w-10 text-sm',
      large: 'h-12 w-12 text-base'
    };
    return map[size];
  }
  const map: Record<ButtonSize, string> = {
    small: 'h-8 px-3 text-sm gap-1.5',
    medium: 'h-10 px-4 text-sm gap-1.5',
    large: 'h-12 px-5 text-base gap-2'
  };
  return map[size];
}

function getShapeClasses(shape: ButtonShape): string {
  const map: Record<ButtonShape, string> = {
    default: 'rounded-lg',
    circle: 'rounded-full',
    round: 'rounded-full'
  };
  return map[shape];
}

function resolveVariant(btnType: ButtonType): ButtonVariant {
  const map: Record<ButtonType, ButtonVariant> = {
    primary: 'solid',
    default: 'outlined',
    dashed: 'outlined',
    text: 'text',
    link: 'link'
  };
  return map[btnType];
}

function getVariantClasses(variant: ButtonVariant, color: ButtonColor, btnType: ButtonType): string {
  const isDashed = btnType === 'dashed';

  // preserved reference styles (border, shadow, outline):
  // primary shadow: 0 2px 0 rgba(33,150,243,0.1), active ring 0 0 0 3px ...
  const colors = {
    primary: {
      solid:
        'bg-primary text-white shadow-[0_2px_0_rgba(33,150,243,0.1)] hover:bg-primary/85 active:bg-primary active:shadow-[0_0_0_3px_rgba(33,150,243,0.25)] dark:shadow-[0_2px_0_rgba(33,150,243,0.2)]',
      outlined: `border ${isDashed ? 'border-dashed' : ''} border-primary text-primary bg-white dark:bg-transparent hover:border-primary/70 hover:text-primary/70 active:border-primary active:text-primary active:shadow-[0_0_0_3px_rgba(33,150,243,0.15)]`,
      filled:
        'bg-primary-light text-primary hover:bg-primary-light/80 active:bg-primary-light active:shadow-[0_0_0_3px_rgba(33,150,243,0.15)] dark:bg-primary/10 dark:text-primary dark:hover:bg-primary/20',
      text: 'text-primary hover:bg-primary-light active:bg-primary-light/80 active:shadow-[0_0_0_3px_rgba(33,150,243,0.1)] dark:hover:bg-primary/10',
      link: 'text-primary hover:text-primary/70 active:text-primary underline-offset-2 hover:underline'
    },
    danger: {
      solid:
        'bg-error-500 text-white shadow-[0_2px_0_rgba(255,38,5,0.06)] hover:bg-error-400 active:bg-error-600 active:shadow-[0_0_0_3px_rgba(240,68,56,0.25)] dark:shadow-[0_2px_0_rgba(240,68,56,0.2)]',
      outlined: `border ${isDashed ? 'border-dashed' : ''} border-error-500 text-error-500 bg-white dark:bg-transparent hover:border-error-400 hover:text-error-400 active:border-error-600 active:text-error-600 active:shadow-[0_0_0_3px_rgba(240,68,56,0.15)]`,
      filled: 'bg-error-50 text-error-500 hover:bg-error-100 active:bg-error-200 active:shadow-[0_0_0_3px_rgba(240,68,56,0.15)] dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20',
      text: 'text-error-500 hover:bg-error-50 active:bg-error-100 active:shadow-[0_0_0_3px_rgba(240,68,56,0.1)] dark:text-error-400 dark:hover:bg-error-500/10',
      link: 'text-error-500 hover:text-error-400 active:text-error-600 underline-offset-2 hover:underline dark:text-error-400'
    },
    default: {
      solid:
        'bg-white text-gray-800 border border-gray-300 shadow-[0_2px_0_rgba(0,0,0,0.02)] hover:border-primary hover:text-primary active:border-primary active:text-primary active:shadow-[0_0_0_3px_rgba(33,150,243,0.1)] dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600',
      outlined: `border ${isDashed ? 'border-dashed' : ''} border-gray-300 text-gray-800 bg-white hover:border-primary hover:text-primary active:border-primary active:text-primary active:shadow-[0_0_0_3px_rgba(33,150,243,0.1)] dark:bg-transparent dark:text-gray-100 dark:border-gray-600`,
      filled: 'bg-gray-100 text-gray-800 hover:bg-gray-200 active:bg-gray-300 active:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
      text: 'text-gray-800 hover:bg-gray-100 active:bg-gray-200 active:shadow-[0_0_0_3px_rgba(0,0,0,0.04)] dark:text-gray-100 dark:hover:bg-gray-800',
      link: 'text-primary hover:text-primary/70 active:text-primary underline-offset-2 hover:underline'
    }
  };

  return colors[color][variant];
}

// ─── Component ───

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      btnType = 'default',
      variant,
      color = 'default',
      size = 'medium',
      shape = 'default',
      icon,
      iconPlacement = 'start',
      loading = false,
      disabled = false,
      block = false,
      htmlType = 'button',
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    const resolvedVariant = variant ?? resolveVariant(btnType);
    const isDisabled = disabled || loading;
    const isIconOnly = !!icon && !children;

    const classes = cn(
      'inline-flex items-center justify-center font-medium cursor-pointer select-none',
      'transition-all duration-150 ease-out',
      'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary',
      getSizeClasses(size, isIconOnly ? 'circle' : shape),
      getShapeClasses(isIconOnly ? 'circle' : shape),
      getVariantClasses(resolvedVariant, color, btnType),
      block && 'w-full',
      isDisabled && 'pointer-events-none opacity-50',
      className
    );

    const iconElement = loading ? <Spinner size={size} /> : icon;

    return (
      <button ref={ref} type={htmlType} disabled={isDisabled} className={classes} aria-disabled={isDisabled || undefined} aria-busy={loading || undefined} {...rest}>
        {iconElement && iconPlacement === 'start' && <span className="shrink-0">{iconElement}</span>}
        {children && <span className="truncate">{children}</span>}
        {iconElement && iconPlacement === 'end' && <span className="shrink-0">{iconElement}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
