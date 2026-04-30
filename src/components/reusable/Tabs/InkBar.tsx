'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';

interface InkBarProps {
  containerRef: RefObject<HTMLDivElement | null>;
  activeValue: string;
}

export default function InkBar({ containerRef, activeValue }: InkBarProps) {
  const [style, setStyle] = useState<CSSProperties>({});

  useEffect(() => {
    if (!containerRef.current) return;
    const activeEl = containerRef.current.querySelector(`[data-tab-value="${activeValue}"]`) as HTMLElement | null;
    if (!activeEl) return;
    setStyle({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
  }, [activeValue, containerRef]);

  return <span className="bg-primary absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-300" style={style} />;
}
