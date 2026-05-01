'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** Calculate position for portal elements anchored to a ref */
export function useAnchorPos(anchorRef: React.RefObject<HTMLElement | null>, visible: boolean) {
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!visible || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({ top: rect.top, left: rect.right + 6 });
  }, [anchorRef, visible]);

  return pos;
}

/** Hover with delayed close to allow mouse travel between trigger and popover */
export function useHoverDelay(delay = 120) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enter = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  }, []);

  const leave = useCallback(() => {
    timer.current = setTimeout(() => setOpen(false), delay);
  }, [delay]);

  return { open, enter, leave } as const;
}

export function isActive(item: { kind: string; href?: string; children?: unknown[] }, pathname: string): boolean {
  if (item.kind === 'page' && item.href) {
    return pathname === item.href || pathname.startsWith(item.href + '/');
  }
  if (item.kind === 'group' && Array.isArray(item.children)) {
    return (item.children as { kind: string; href?: string; children?: unknown[] }[]).some(c => isActive(c, pathname));
  }
  return false;
}
