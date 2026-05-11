'use client';

import { useRef, useState } from 'react';

import Link from 'next/link';

import cn from '@helpers/cn';

import { ActiveBar } from './ActiveBar';
import { FloatingTooltip } from './FloatingTooltip';
import { isActive } from './hooks';
import type { MenuPageItem } from './interface';

interface MenuPageProps {
  item: MenuPageItem;
  pathname: string;
  drawerOpen: boolean;
}

/** Navigable leaf menu item — dot/icon when collapsed, full label when expanded */
export function MenuPage({ item, pathname, drawerOpen }: MenuPageProps) {
  const active = isActive(item, pathname);
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  if (!drawerOpen) {
    return (
      <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="relative">
        <Link
          href={item.href}
          className={cn('mx-auto relative flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg transition-all', active ? 'bg-white/15' : hovered ? 'bg-white/10' : '')}
          aria-label={item.label}
        >
          {active && <ActiveBar />}
          {item.icon ? (
            <span className={cn('transition-colors', active || hovered ? 'text-white' : 'text-white/70')}>{item.icon}</span>
          ) : (
            <span className={cn('h-[6px] w-[6px] rounded-sm transition-all', active ? 'bg-primary shadow-[0_0_6px_rgba(33,150,243,0.5)]' : hovered ? 'bg-white/80' : 'bg-white/35')} />
          )}
        </Link>
        <FloatingTooltip anchorRef={ref} label={item.label} visible={hovered} />
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'group relative flex h-[36px] cursor-pointer items-center gap-3 rounded-lg px-3 transition-all duration-150',
        active ? 'bg-white/12 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white/90'
      )}
    >
      {active && <ActiveBar />}
      {item.icon ? (
        <span className={cn('shrink-0 transition-colors', active ? 'text-white' : 'text-white/70')}>{item.icon}</span>
      ) : (
        <span className={cn('h-[5px] w-[5px] shrink-0 rounded-full transition-colors', active ? 'bg-primary' : 'bg-current opacity-50')} />
      )}
      <span className={cn('truncate text-[13px]', active ? 'font-semibold' : 'font-medium')}>{item.label}</span>
    </Link>
  );
}
