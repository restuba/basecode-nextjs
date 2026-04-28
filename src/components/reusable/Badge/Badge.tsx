'use client';

import React, { forwardRef } from 'react';

import cn from '@helpers/cn';

import type { BadgeColor, BadgeProps, RibbonProps } from './interface';

// ─── Color map (fixed hex for consistency across themes) ───

const colorMap: Record<BadgeColor, string> = {
  primary: '#2196f3',
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#22c55e',
  yellow: '#eab308',
  orange: '#f97316',
  purple: '#a855f7',
  pink: '#ec4899',
  gray: '#6b7280'
};

// ─── Helpers ───

function getDisplayCount(count: React.ReactNode, overflowCount: number): React.ReactNode {
  if (typeof count === 'number' && count > overflowCount) {
    return `${overflowCount}+`;
  }
  return count;
}

function shouldShowBadge(count: React.ReactNode, showZero: boolean, dot: boolean): boolean {
  if (dot) return true;
  if (count === undefined || count === null) return false;
  if (count === 0 && !showZero) return false;
  return true;
}

// ─── Main component ───

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ count, overflowCount = 99, showZero = false, dot = false, color = 'red', size = 'default', offset, slotProps = {}, children, title, effect = true, className, style, id }, ref) => {
    const { root, badge } = slotProps;
    const badgeColor = colorMap[color];

    const hasCountOrDot = count !== undefined || dot;

    // ── Legacy capsule mode: children without count/dot ──
    if (children && !hasCountOrDot) {
      return (
        <div
          id={id || 'badge'}
          ref={ref}
          className={cn('inline-flex items-center px-5 py-3 rounded-full border text-sm font-semibold', 'bg-black text-white dark:bg-white dark:text-gray-900', effect && 'shine-animation', className)}
          style={style}
        >
          {children}
        </div>
      );
    }

    // ── Standalone badge (no children) ──
    if (!children) {
      const displayCount = getDisplayCount(count, overflowCount);
      const shouldShow = shouldShowBadge(count, showZero, dot);

      if (!shouldShow && !dot) return null;

      if (dot) {
        return (
          <span {...root} className={cn('inline-block h-[6px] w-[6px] rounded-full', root?.className, className)} style={{ backgroundColor: badgeColor, ...root?.style, ...style }} title={title} />
        );
      }

      return (
        <span
          {...root}
          className={cn(
            'inline-flex items-center justify-center rounded-full font-medium text-white',
            size === 'small' ? 'h-4 min-w-4 px-1 text-[8px]' : 'h-5 min-w-5 px-1.5 text-[11px]',
            root?.className,
            className
          )}
          style={{ backgroundColor: badgeColor, ...root?.style, ...style }}
          title={title ?? String(displayCount)}
        >
          {displayCount}
        </span>
      );
    }

    // ── Wrapping children with count/dot ──
    const shouldShow = shouldShowBadge(count, showZero, dot);
    const displayCount = getDisplayCount(count, overflowCount);
    const offsetStyle = offset ? { right: -offset[0], top: offset[1] } : {};

    return (
      <span {...root} className={cn('relative inline-flex', root?.className, className)} style={{ ...root?.style, ...style }}>
        {children}

        {dot && shouldShow && (
          <span
            {...badge}
            className={cn('absolute top-0 right-0 h-[6px] w-[6px] translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white dark:ring-gray-900', badge?.className)}
            style={{ backgroundColor: badgeColor, ...offsetStyle, ...badge?.style }}
            title={title}
          />
        )}

        {!dot && shouldShow && (
          <span
            {...badge}
            className={cn(
              'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full font-medium text-white ring-2 ring-white dark:ring-gray-900',
              size === 'small' ? 'h-4 min-w-4 px-0.5 text-[8px]' : 'h-5 min-w-5 px-1 text-[11px]',
              'flex items-center justify-center',
              badge?.className
            )}
            style={{ backgroundColor: badgeColor, ...offsetStyle, ...badge?.style }}
            title={title ?? String(displayCount)}
          >
            {displayCount}
          </span>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// ─── Ribbon sub-component ───

function Ribbon({ text, color = 'blue', placement = 'end', children, slotProps = {} }: RibbonProps) {
  const { root, ribbon } = slotProps;
  const ribbonColor = colorMap[color];

  return (
    <div {...root} className={cn('relative overflow-hidden', root?.className)}>
      {children}
      <div
        {...ribbon}
        className={cn('absolute top-2 flex items-center px-2 py-0.5 text-xs font-medium text-white', placement === 'end' ? 'right-0 rounded-l' : 'left-0 rounded-r', ribbon?.className)}
        style={{ backgroundColor: ribbonColor, ...ribbon?.style }}
      >
        {text}
      </div>
    </div>
  );
}

type BadgeType = typeof Badge & {
  Ribbon: typeof Ribbon;
};

const BadgeWithRibbon = Badge as BadgeType;
BadgeWithRibbon.Ribbon = Ribbon;

export default BadgeWithRibbon;
