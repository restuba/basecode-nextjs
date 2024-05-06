import React from 'react';

import Link from 'next/link';

import Icons from '@components/reusable/Icons';
import { navigationMenu } from '@constants/navigation-menu';

const MainMenu = () => {
  return (
    <div className="hidden items-center gap-x-5 md:flex">
      <Link href="/" className="flex items-center space-x-2">
        <Icons type="logo" className="h-6 w-6" />
        <span className="hidden font-bold sm:inline-block">CRA</span>
      </Link>
      <nav className="flex items-center gap-4 text-sm lg:gap-6">
        {navigationMenu.mainMenu.map(item => {
          return (
            <Link
              key={item.href}
              href={item.href as string}
              className="text-gray-300 transition-colors hover:text-foreground/80"
            >
              {item.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default MainMenu;
