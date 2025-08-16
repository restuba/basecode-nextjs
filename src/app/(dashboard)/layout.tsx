'use client';

import React from 'react';

import { ClassValue } from 'clsx';

import Header from '@components/reusable/Header';
import { MenuIcon } from '@components/reusable/Icons';
import Sidebar from '@components/reusable/Sidebar';
import { useSidebar } from '@contexts/SidebarContext';
import cn from '@helpers/cn';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { isExpanded, isHovered, isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();

  console.log(isExpanded);

  const onHandleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const mainContentMargin: ClassValue = isMobileOpen ? 'ml-0' : isExpanded || isHovered ? 'lg:ml-[290px]' : 'lg:ml-[90px]';

  return (
    <div className="min-h-screen xl:flex">
      <Sidebar />
      {/* main content */}
      <div className={cn('flex-1 transition-all duration-300 ease-in-out', mainContentMargin)}>
        <button
          className="flex flex-row justify-center items-center size-10 border text-gray-500 border-gray-200 rounded-lg dark:border-gray-800 dark:text-gray-400 lg:size-11"
          onClick={onHandleToggle}
        >
          <MenuIcon />
        </button>
        <Header />
        <div className="container grid max-w-screen-2xl">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
