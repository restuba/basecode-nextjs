'use client';

import { createPortal } from 'react-dom';

import { useAnchorPos } from './hooks';

interface FloatingTooltipProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  label: string;
  visible: boolean;
}

export function FloatingTooltip({ anchorRef, label, visible }: FloatingTooltipProps) {
  const pos = useAnchorPos(anchorRef, visible);
  if (!visible) return null;

  return createPortal(
    <div className="animate-pop-in pointer-events-none fixed z-9999" style={{ top: pos.top, left: pos.left }}>
      <div className="flex h-8 items-center rounded-lg border border-gray-100 bg-white px-3 shadow-lg dark:border-gray-700 dark:bg-gray-800">
        <span className="text-[12px] font-medium whitespace-nowrap text-gray-700 dark:text-gray-200">{label}</span>
      </div>
    </div>,
    document.body
  );
}
