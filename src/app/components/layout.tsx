import React from 'react';

import Link from 'next/link';

import { navigationMenu } from '@constants/navigation-menu';

type ComponentsLayoutProps = {
  children: React.ReactNode;
};

export default function ComponentsLayout({ children }: ComponentsLayoutProps) {
  return (
    <div className="grid grid-cols-[280px_minmax(0,1fr)]">
      <aside className="mr-4 hidden h-[calc(100vh-56px-1px)] w-full overflow-y-auto border-r py-5 md:grid">
        <div className="flex w-full flex-col gap-y-4 overflow-x-hidden">
          {navigationMenu.sidebarMenu.map((item, idx) => {
            return (
              <div key={idx} className="flex flex-col gap-y-4 border-b pb-3">
                <h4 className="text-base font-semibold">
                  {item.href ? <Link href={item.href}>{item.title}</Link> : `${item.title}`}
                </h4>
                {item.items.length > 0 && (
                  <div className="flex flex-col gap-y-3">
                    {item.items.map((subItem, idxSubItem) => {
                      return (
                        <Link
                          key={idxSubItem}
                          className="text-sm text-primary/70 hover:text-primary"
                          href={subItem.href as string}
                        >
                          {subItem.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
      <div className="py-5 md:px-4">{children}</div>
    </div>
  );
}
