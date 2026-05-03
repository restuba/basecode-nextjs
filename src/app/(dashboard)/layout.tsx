'use client';

import React, { useEffect, useState } from 'react';

import Drawer from '@components/reusable/Drawer';
import type { MenuItem } from '@components/reusable/Drawer';
import Header from '@components/reusable/Header';
import { BoxCubeIcon, CalenderIcon, GridIcon, ListIcon, PageIcon, PieChartIcon, PlugInIcon, TableIcon, UserCircleIcon } from '@components/reusable/Icons';
import cn from '@helpers/cn';

const MENU_ITEMS: MenuItem[] = [
  {
    kind: 'group',
    label: 'Main',
    children: [
      { kind: 'page', label: 'Dashboard', href: '/', icon: <GridIcon /> },
      { kind: 'page', label: 'Calendar', href: '/calendar', icon: <CalenderIcon /> },
      { kind: 'page', label: 'User Profile', href: '/user-profile', icon: <UserCircleIcon /> }
    ]
  },
  {
    kind: 'group',
    label: 'Data',
    children: [
      {
        kind: 'group',
        label: 'Forms',
        children: [{ kind: 'page', label: 'Form Elements', href: '/form-elements' }]
      },
      { kind: 'page', label: 'Tables', href: '/tables', icon: <TableIcon /> },
      { kind: 'page', label: 'Pages', href: '/pages', icon: <PageIcon /> }
    ]
  },
  {
    kind: 'group',
    label: 'Components',
    children: [
      { kind: 'page', label: 'Button', href: '/components/button', icon: <ListIcon /> },
      { kind: 'page', label: 'Badge', href: '/components/badge' },
      { kind: 'page', label: 'Chip', href: '/components/chip' },
      { kind: 'page', label: 'Modal', href: '/components/modal' },
      { kind: 'page', label: 'Select', href: '/components/select' },
      { kind: 'page', label: 'Tabs', href: '/components/tabs' },
      { kind: 'page', label: 'Pagination', href: '/components/pagination' },
      { kind: 'page', label: 'Breadcrumb', href: '/components/breadcrumb' },
      { kind: 'page', label: 'Input', href: '/components/input' },
      { kind: 'page', label: 'Table', href: '/components/table' },
      { kind: 'page', label: 'App Helpers', href: '/components/app/helpers' }
    ]
  },
  {
    kind: 'group',
    label: 'Other',
    children: [
      { kind: 'page', label: 'Charts', href: '/charts', icon: <PieChartIcon /> },
      { kind: 'page', label: 'Icons', href: '/icons', icon: <BoxCubeIcon /> },
      { kind: 'page', label: 'Authentication', href: '/auth', icon: <PlugInIcon /> }
    ]
  }
];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [expanded, setExpanded] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setExpanded(false);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const toggle = () => setExpanded(p => !p);
  const collapse = () => setExpanded(false);

  const mainMargin = isMobile ? 'ml-0' : expanded ? 'lg:ml-[240px]' : 'lg:ml-[74px]';

  return (
    <div className="min-h-screen">
      <Drawer expanded={expanded} onToggle={toggle} onCollapse={collapse} isMobile={isMobile} items={MENU_ITEMS} title="APP" footer="v1.0.0" />
      <div className={cn('flex-1 transition-all duration-300 ease-in-out flex flex-col', mainMargin)}>
        <Header onMenuClick={toggle} sidebarExpanded={expanded} isMobile={isMobile} />
        <div className="w-full flex-1 grid p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
