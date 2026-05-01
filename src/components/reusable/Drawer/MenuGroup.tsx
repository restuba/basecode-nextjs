'use client';

import { useRef, useState } from 'react';

import Link from 'next/link';

import { ChevronRotateIcon } from '@components/reusable/Icons';
import cn from '@helpers/cn';

import { ActiveBar } from './ActiveBar';
import { FloatingPanel } from './FloatingPanel';
import { isActive, useHoverDelay } from './hooks';
import type { MenuGroupItem } from './interface';

interface MenuGroupProps {
  item: MenuGroupItem;
  pathname: string;
  drawerOpen: boolean;
}

export function MenuGroup({ item, pathname, drawerOpen }: MenuGroupProps) {
  const active = isActive(item, pathname);
  const ref = useRef<HTMLDivElement>(null);
  const hover = useHoverDelay(120);
  const [collapseOpen, setCollapseOpen] = useState(active);

  // Collapsed mode: dot + hover popover
  if (!drawerOpen) {
    return (
      <div ref={ref} onMouseEnter={hover.enter} onMouseLeave={hover.leave} className="relative">
        {active && <ActiveBar />}
        <button
          type="button"
          className={cn('mx-auto flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg transition-all', active || hover.open ? 'bg-white/15' : 'hover:bg-white/10')}
          aria-label={item.label}
        >
          <span className={cn('h-[6px] w-[6px] rounded-sm transition-all', active ? 'bg-primary shadow-[0_0_6px_rgba(33,150,243,0.5)]' : hover.open ? 'bg-white/80' : 'bg-white/35')} />
        </button>

        <FloatingPanel anchorRef={ref} visible={hover.open} onClose={hover.leave} onMouseEnter={hover.enter}>
          <div className="border-b border-gray-100 px-3 py-2 text-[11px] font-bold tracking-wider text-gray-400 uppercase dark:border-gray-700">{item.label}</div>
          <div className="py-1">
            {item.children.map(child => {
              if (child.kind !== 'page') return null;
              const childActive = isActive(child, pathname);
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    'flex h-[34px] cursor-pointer items-center gap-2.5 px-3 text-[13px] transition-colors',
                    childActive
                      ? 'text-primary bg-primary/10 font-semibold dark:bg-primary/20'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white'
                  )}
                >
                  <span className={cn('h-1 w-1 rounded-full', childActive ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600')} />
                  {child.label}
                </Link>
              );
            })}
          </div>
        </FloatingPanel>
      </div>
    );
  }

  // Expanded mode: collapsible list
  return (
    <div>
      <button
        type="button"
        onClick={() => setCollapseOpen(p => !p)}
        className={cn(
          'group relative flex h-[36px] w-full cursor-pointer items-center gap-3 rounded-lg px-3 transition-all duration-150',
          active ? 'bg-white/8 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white/90'
        )}
      >
        {active && <ActiveBar />}
        <span className={cn('h-[5px] w-[5px] shrink-0 rounded-full transition-colors', active ? 'bg-primary' : 'bg-current opacity-50')} />
        <span className={cn('flex-1 truncate text-left text-[13px]', active ? 'font-semibold' : 'font-medium')}>{item.label}</span>
        <span className="text-white/30 transition-colors group-hover:text-white/50">
          <ChevronRotateIcon open={collapseOpen} />
        </span>
      </button>

      <div className={cn('overflow-hidden transition-all duration-200', collapseOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0')}>
        <div className="mt-1 ml-[18px] flex flex-col border-l border-white/10 pl-3">
          {item.children.map(child => {
            if (child.kind !== 'page') return null;
            const childActive = isActive(child, pathname);
            return (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  'flex h-[32px] cursor-pointer items-center gap-2 rounded-md px-2 text-[12px] transition-all duration-150',
                  childActive ? 'font-semibold text-white' : 'text-white/50 hover:text-white/80'
                )}
              >
                <span className={cn('h-1 w-1 shrink-0 rounded-full', childActive ? 'bg-primary' : 'bg-white/25')} />
                {child.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
