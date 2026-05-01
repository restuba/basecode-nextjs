'use client';

import { createPortal } from 'react-dom';

import { useAnchorPos } from './hooks';

interface FloatingPanelProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  visible: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  children: React.ReactNode;
}

export function FloatingPanel({ anchorRef, visible, onClose, onMouseEnter, children }: FloatingPanelProps) {
  const pos = useAnchorPos(anchorRef, visible);
  if (!visible) return null;

  return createPortal(
    <div
      className="animate-pop-in fixed z-9999 max-h-[70vh] min-w-[190px] overflow-y-auto rounded-xl border border-gray-100 bg-white py-1 shadow-2xl dark:border-gray-700 dark:bg-gray-800"
      style={{ top: pos.top, left: pos.left }}
      onMouseLeave={onClose}
      onMouseEnter={onMouseEnter}
    >
      {children}
    </div>,
    document.body
  );
}
