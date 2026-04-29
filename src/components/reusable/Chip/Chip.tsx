'use client';

import type { MouseEvent } from 'react';

import cn from '@helpers/cn';

import type { ChipColor, ChipProps } from './interface';

const FILLED_COLORS: Record<ChipColor, string> = {
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100',
  primary: 'bg-primary/10 text-primary dark:bg-primary/20',
  success: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-300',
  error: 'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-300',
  warning: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-300',
  info: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-300'
};

const OUTLINED_COLORS: Record<ChipColor, string> = {
  default: 'border-gray-300 text-gray-800 dark:border-gray-600 dark:text-gray-100',
  primary: 'border-primary text-primary',
  success: 'border-success-400 text-success-700 dark:text-success-300',
  error: 'border-error-400 text-error-700 dark:text-error-300',
  warning: 'border-warning-400 text-warning-700 dark:text-warning-300',
  info: 'border-blue-light-400 text-blue-light-700 dark:text-blue-light-300'
};

const DELETE_COLORS: Record<ChipColor, string> = {
  default: 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-200',
  primary: 'text-primary/60 hover:text-primary',
  success: 'text-success-500 hover:text-success-700',
  error: 'text-error-500 hover:text-error-700',
  warning: 'text-warning-500 hover:text-warning-700',
  info: 'text-blue-light-500 hover:text-blue-light-700'
};

function DeleteIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
    </svg>
  );
}

export default function Chip({ label, variant = 'filled', size = 'medium', color = 'default', icon, avatar, onDelete, onClick, disabled = false, style, className = '' }: ChipProps) {
  const isClickable = !!onClick;
  const isFilled = variant === 'filled';

  const sizeClasses = size === 'small' ? 'h-6 text-xs px-2 gap-1' : 'h-8 text-sm px-3 gap-1.5';
  const colorClasses = isFilled ? FILLED_COLORS[color] : cn('border', OUTLINED_COLORS[color], 'bg-white dark:bg-transparent');
  const interactiveClasses = isClickable && !disabled ? 'cursor-pointer hover:shadow-sm active:scale-95' : '';
  const disabledClasses = disabled ? 'opacity-50 pointer-events-none' : '';

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable && !disabled ? 0 : undefined}
      onClick={!disabled ? onClick : undefined}
      onKeyDown={
        isClickable && !disabled
          ? e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e as unknown as MouseEvent<HTMLDivElement>);
              }
            }
          : undefined
      }
      className={cn('inline-flex items-center rounded-full font-medium transition-all select-none', sizeClasses, colorClasses, interactiveClasses, disabledClasses, className)}
      style={style}
    >
      {avatar && <span className={cn('-ml-1 shrink-0', size === 'small' ? 'h-5 w-5' : 'h-6 w-6')}>{avatar}</span>}

      {!avatar && icon && <span className="shrink-0">{icon}</span>}

      <span className="truncate">{label}</span>

      {onDelete && (
        <button
          type="button"
          onClick={e => {
            e.stopPropagation();
            if (!disabled) onDelete();
          }}
          disabled={disabled}
          className={cn('-mr-1 shrink-0 cursor-pointer rounded-full transition-colors', DELETE_COLORS[color])}
          aria-label="Remove"
        >
          <DeleteIcon />
        </button>
      )}
    </div>
  );
}
