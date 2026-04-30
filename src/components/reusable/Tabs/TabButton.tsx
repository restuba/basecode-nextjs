'use client';

import cn from '@helpers/cn';

import type { TabItem } from './interface';

interface TabButtonProps extends TabItem {
  isActive: boolean;
  isFullWidth: boolean;
  onClick: () => void;
}

const ICON_DIRECTION: Record<string, string> = {
  start: 'flex-row',
  end: 'flex-row-reverse',
  top: 'flex-col',
  bottom: 'flex-col-reverse'
};

export default function TabButton({ value, label, icon, iconPosition = 'start', disabled = false, isActive, isFullWidth, onClick }: TabButtonProps) {
  const flexDir = ICON_DIRECTION[iconPosition] ?? 'flex-row';

  return (
    <button
      type="button"
      role="tab"
      data-tab-value={value}
      aria-selected={isActive}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={() => !disabled && onClick()}
      className={cn(
        'relative flex shrink-0 cursor-pointer items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors select-none',
        flexDir,
        isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-100',
        disabled && 'pointer-events-none cursor-not-allowed opacity-50',
        isFullWidth && 'flex-1'
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {label && <span>{label}</span>}
    </button>
  );
}
