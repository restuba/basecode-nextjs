'use client';

import React from 'react';

import Link from 'next/link';

import { siteConfig } from '@constants/site';

import Icons from '../Icons';
import CommandMenu from './Contents/CommandMenu';
import MainMenu from './Contents/MainMenu';
import MobileMenu from './Contents/MobileMenu';

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b  border-border bg-background">
      <div className="container flex h-14 max-w-screen-2xl items-center gap-x-4">
        {/* main navigation menu */}
        <MainMenu />
        {/* mobile navigation menu */}
        <MobileMenu />
        {/* command navigation menu */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <CommandMenu />
          </div>
          <nav className="flex items-center gap-x-4">
            <Link href={siteConfig.links.github} target="_blank">
              <div className="">
                <Icons type="gitHub" className="h-4 w-4" />
                <span className="sr-only">Github</span>
              </div>
            </Link>
            <Link href={siteConfig.links.twitter} target="_blank">
              <div className="">
                <Icons type="twitter" className="h-3 w-3 fill-current" />
                <span className="sr-only">Twitter</span>
              </div>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
