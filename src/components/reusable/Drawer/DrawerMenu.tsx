'use client';

import cn from '@helpers/cn';

import type { MenuItem } from './interface';
import { MenuGroup } from './MenuGroup';
import { MenuPage } from './MenuPage';

interface DrawerMenuProps {
  items: MenuItem[];
  pathname: string;
  drawerOpen: boolean;
}

/** Renders the full menu tree — Level 1 items dispatch to Page or Group */
export function DrawerMenu({ items, pathname, drawerOpen }: DrawerMenuProps) {
  return (
    <div className="drawer-scrollbar flex-1 overflow-y-auto px-2 pt-3 pb-4">
      {items.map(item => (
        <Level1Item key={item.kind === 'page' ? item.href : item.label} item={item} pathname={pathname} drawerOpen={drawerOpen} />
      ))}
    </div>
  );
}

function Level1Item({ item, pathname, drawerOpen }: { item: MenuItem; pathname: string; drawerOpen: boolean }) {
  if (item.kind === 'page') {
    return <MenuPage item={item} pathname={pathname} drawerOpen={drawerOpen} />;
  }
  return (
    <div>
      {drawerOpen ? (
        <div className="mt-4 mb-1.5 flex items-center gap-2 px-3">
          <span className="text-[10px] font-bold tracking-[0.15em] text-white/25 uppercase">{item.label}</span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
      ) : (
        <div className={cn('mx-4 my-3 border-t border-white/8')} />
      )}
      <div className="flex flex-col gap-px">
        {item.children.map(child => (
          <Level2Item key={child.kind === 'page' ? child.href : child.label} item={child} pathname={pathname} drawerOpen={drawerOpen} />
        ))}
      </div>
    </div>
  );
}

function Level2Item({ item, pathname, drawerOpen }: { item: MenuItem; pathname: string; drawerOpen: boolean }) {
  if (item.kind === 'page') return <MenuPage item={item} pathname={pathname} drawerOpen={drawerOpen} />;
  return <MenuGroup item={item} pathname={pathname} drawerOpen={drawerOpen} />;
}
