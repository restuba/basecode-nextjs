'use client';

import { usePathname } from 'next/navigation';

import { CollapseIcon, ExpandIcon } from '@components/reusable/Icons';
import cn from '@helpers/cn';

import { DrawerMenu } from './DrawerMenu';
import type { DrawerProps } from './interface';

export default function Drawer({ expanded, onToggle, onCollapse, isMobile, items, title = 'APP', footer }: DrawerProps) {
  const pathname = usePathname();

  // Mobile: always 240px, slide in/out via translate
  // Desktop: always visible, toggle between 74px and 240px
  const isWide = isMobile ? true : expanded;
  const isOffscreen = isMobile && !expanded;

  return (
    <>
      {/* Overlay — mobile only */}
      {isMobile && (
        <div
          className={cn('fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] transition-opacity duration-200', expanded ? 'opacity-100' : 'pointer-events-none opacity-0')}
          onClick={onCollapse}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 flex h-dvh flex-col bg-linear-to-b from-[#2C4F7C] to-[#1E3A5F] transition-all duration-200 ease-in-out dark:from-gray-900 dark:to-gray-950',
          isWide ? 'w-[240px]' : 'w-[74px]',
          isOffscreen ? '-translate-x-full' : 'translate-x-0'
        )}
      >
        {/* Header */}
        <div className="flex h-[64px] shrink-0 items-center border-b border-white/8 px-4">
          {isWide ? (
            <div className="flex w-full items-center justify-between">
              <span className="text-[15px] font-semibold tracking-[0.2em] text-white">{title}</span>
              <button
                onClick={onCollapse}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white/40 transition-colors hover:bg-white/10 hover:text-white/80"
                aria-label="Collapse menu"
              >
                <CollapseIcon />
              </button>
            </div>
          ) : (
            <div className="flex w-full justify-center">
              <button
                onClick={onToggle}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/10 hover:text-white/80"
                aria-label="Expand menu"
              >
                <ExpandIcon />
              </button>
            </div>
          )}
        </div>

        {/* Menu */}
        <DrawerMenu items={items} pathname={pathname} drawerOpen={isWide} />

        {/* Footer */}
        <div className="shrink-0 border-t border-white/5 px-4 py-3">
          {isWide ? (
            <p className="text-[10px] text-white/20">{footer ?? 'v1.0.0'}</p>
          ) : (
            <div className="flex justify-center">
              <span className="h-1 w-1 rounded-full bg-white/15" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
