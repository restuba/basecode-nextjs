import React, { useCallback, useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useSidebar } from '@contexts/SidebarContext';
import cn from '@helpers/cn';

import { BoxCubeIcon, CalenderIcon, ChevronDownIcon, CloseIcon, GridIcon, HorizontaLDots, ListIcon, PageIcon, PieChartIcon, PlugInIcon, TableIcon, UserCircleIcon } from '../Icons';

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  children?: { name: string; path: string }[];
};

const primaryItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: 'Dashboard',
    path: '/'
  },
  {
    icon: <CalenderIcon />,
    name: 'Calendar',
    path: '/calendar'
  },
  {
    icon: <UserCircleIcon />,
    name: 'User Profile',
    path: '/user-profile'
  },
  {
    icon: <ListIcon />,
    name: 'Forms',
    children: [{ name: 'Form Elements', path: '/form-elements' }]
  },
  {
    icon: <TableIcon />,
    name: 'Tables',
    path: '/tables'
  },
  {
    icon: <PageIcon />,
    name: 'Pages',
    path: '/pages'
  }
];

const secondaryItems: NavItem[] = [
  {
    icon: <PieChartIcon />,
    name: 'Charts',
    path: '/charts'
  },
  {
    icon: <BoxCubeIcon />,
    name: 'Components',
    children: [
      {
        name: 'Breadcrumb',
        path: '/components/breadcrumb'
      },
      {
        name: 'Input',
        path: '/components/input'
      },
      {
        name: 'Message',
        path: '/components/app/message'
      },
      {
        name: 'Table',
        path: '/components/table'
      }
    ]
  },
  {
    icon: <PlugInIcon />,
    name: 'Authentication',
    path: '/auth'
  }
];

const Sidebar = () => {
  const pathname = usePathname();

  const { isExpanded, isMobileOpen, isHovered, setIsHovered, toggleMobileSidebar } = useSidebar();
  const [openSubmenu, setOpenSubmenu] = useState<{ type: 'primary' | 'secondary'; index: number } | null>(null);

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  const onRenderMenuItems = (items: NavItem[], type: 'primary' | 'secondary') => {
    return (
      <ul className={cn('flex flex-col gap-y-3')}>
        {items.map((item, index) => {
          return (
            <li key={item.name}>
              {item.path && (
                <Link
                  href={item.path}
                  className={cn('menu-item group', isActive(item.path) ? 'menu-item-active' : 'menu-item-inactive', !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start')}
                >
                  <span className={cn(isActive(item.path) ? 'menu-item-icon-active' : 'menu-item-icon-inactive')}>{item.icon}</span>
                  {(isExpanded || isHovered || isMobileOpen) && <span className="text-nowrap">{item.name}</span>}
                </Link>
              )}
              {!item.path && (
                <button
                  className={cn(
                    'menu-item group cursor-pointer',
                    openSubmenu?.type === type && openSubmenu?.index === index ? 'menu-item-active' : 'menu-item-inactive',
                    !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start'
                  )}
                  onClick={() => {
                    setOpenSubmenu(prev => {
                      if (prev && prev.type === type && prev.index === index) {
                        return null;
                      }
                      return { type, index };
                    });
                  }}
                >
                  <span className={cn(openSubmenu?.type === type && openSubmenu?.index === index ? 'menu-item-icon-active' : 'menu-item-icon-inactive')}>{item.icon}</span>
                  {(isExpanded || isHovered || isMobileOpen) && <span className="text-nowrap">{item.name}</span>}
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <ChevronDownIcon className={cn('ml-auto size-5 transition-transform duration-200', openSubmenu?.type === type && openSubmenu?.index === index && 'rotate-180 text-brand-500')} />
                  )}
                </button>
              )}
              {item.children && (isExpanded || isHovered || isMobileOpen) && (
                <div className={cn('duration-300 grid transition-all ease-in-out', openSubmenu?.type === type && openSubmenu?.index === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <ul className="mt-2 gap-y-1 ml-9 overflow-hidden">
                    {item.children.map(subItem => {
                      return (
                        <li key={subItem.path}>
                          <Link
                            href={subItem.path}
                            className={cn('menu-dropdown-item dark:text-white text-nowrap', isActive(subItem.path ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'))}
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  const onSetInitialMenuActive = useCallback(() => {
    let submenuMatched = false;
    const types = ['primary', 'secondary'];
    types.forEach(type => {
      const items = type === 'primary' ? primaryItems : secondaryItems;
      items.forEach((item, index) => {
        if (submenuMatched) return;
        if (item.path && isActive(item.path)) {
          setOpenSubmenu(null);
        }
        if (item.children) {
          item.children.forEach(subItem => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({ type: type as 'primary' | 'secondary', index });
              submenuMatched = true;
            }
          });
        }
      });
    });
  }, [isActive]);

  useEffect(() => {
    onSetInitialMenuActive();
  }, [onSetInitialMenuActive]);

  return (
    <>
      {/* backdrop */}
      {isMobileOpen && (
        <div className={cn('fixed inset-0 z-50 bg-gray-900/60')} onClick={toggleMobileSidebar}>
          <button className="fixed flex right-3 top-3 flex-row justify-center items-center size-10 border border-gray-200 rounded-lg dark:border-gray-400 lg:size-11">
            <CloseIcon className="fill-gray-900 dark:fill-white" />
          </button>
        </div>
      )}
      {/* sidebar */}
      <aside
        className={cn(
          'fixed flex flex-col lg:mt-0 top-0 left-0 px-5 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r  border-gray-200',
          isExpanded || isMobileOpen || isHovered ? 'w-[290px]' : 'w-[90px]',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0'
        )}
        onMouseEnter={() => !isExpanded && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* logo */}
        <div className={cn('py-8 flex dark:text-white', !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start')}>
          <Link href="/" className="bg-brand-500 w-full p-2 rounded-sm">
            {isExpanded || isHovered || isMobileOpen ? <div>Logo</div> : <div className="text-center">L</div>}
          </Link>
        </div>
        {/* menu */}
        <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
          <nav className="mb-6 flex flex-col gap-y-6">
            <div>
              <h2 className={cn('mb-4 text-xs uppercase flex leading-[20px] text-gray-400', !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start')}>
                {isExpanded || isHovered || isMobileOpen ? 'Menu' : <HorizontaLDots />}
              </h2>
              {onRenderMenuItems(primaryItems, 'primary')}
            </div>
            <div>
              <h2 className={cn('mb-4 text-xs uppercase flex leading-[20px] text-gray-400', !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start')}>
                {isExpanded || isHovered || isMobileOpen ? 'Others' : <HorizontaLDots />}
              </h2>
              {onRenderMenuItems(secondaryItems, 'secondary')}
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
