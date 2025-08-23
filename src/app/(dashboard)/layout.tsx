'use client';

import React from 'react';

import { ClassValue } from 'clsx';

import Header from '@components/reusable/Header';
import Sidebar from '@components/reusable/Sidebar';
import { useSidebar } from '@contexts/SidebarContext';
import cn from '@helpers/cn';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  const mainContentMargin: ClassValue = isMobileOpen ? 'ml-0' : isExpanded || isHovered ? 'lg:ml-[290px]' : 'lg:ml-[90px]';

  return (
    <div className="min-h-screen xl:flex">
      <Sidebar />
      {/* main content */}
      <div className={cn('flex-1 transition-all flex flex-col duration-300 ease-in-out', mainContentMargin)}>
        <Header />
        <div className="w-full flex-1 grid p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
