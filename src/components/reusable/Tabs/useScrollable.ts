'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { TabVariant } from './interface';

export default function useScrollable(variant: TabVariant) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(false);

  const checkScroll = useCallback(() => {
    if (variant !== 'scrollable' || !scrollRef.current) return;
    const el = scrollRef.current;
    setShowLeftBtn(el.scrollLeft > 0);
    setShowRightBtn(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, [variant]);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el || variant !== 'scrollable') return;

    el.addEventListener('scroll', checkScroll);
    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      observer.disconnect();
    };
  }, [checkScroll, variant]);

  const onScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' });
  };

  const onScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
  };

  return { scrollRef, showLeftBtn, showRightBtn, onScrollLeft, onScrollRight };
}
