import React from 'react';

import Link from 'next/link';

import Icons from '@components/reusable/Icons';
import { siteConfig } from '@constants/site';

const navigationMenu = [
  {
    path: '/docs',
    name: 'Docs'
  },
  {
    path: '/docs/components',
    name: 'Components'
  },
  {
    path: '/themes',
    name: 'Themes'
  },
  {
    path: '/examples',
    name: 'Examples'
  },
  {
    path: '/blocks',
    name: 'Blocks'
  },
  {
    path: siteConfig.links.github,
    name: 'Github'
  }
];

const MainMenu = () => {
  return (
    <div className="hidden items-center gap-x-5 md:flex">
      <Link href="/" className="flex items-center space-x-2">
        <Icons type="logo" className="h-6 w-6" />
        <span className="hidden font-bold sm:inline-block">CRA</span>
      </Link>
      <nav className="flex items-center gap-4 text-sm lg:gap-6">
        {navigationMenu.map(item => {
          return (
            <Link key={item.path} href={item.path} className="text-gray-300 transition-colors hover:text-foreground/80">
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default MainMenu;
