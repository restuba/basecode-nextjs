'use client';

import React from 'react';

import Link from 'next/link';

import cn from '@helpers/cn';

import { BreadcrumbItemProps } from './interface';

/**
 * Individual breadcrumb item component.
 * Can be used standalone with Breadcrumb.Item syntax.
 */
export const BreadcrumbItem: React.FC<BreadcrumbItemProps> = ({ href, icon, active = false, className, children }) => {
  const content = (
    <>
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </>
  );

  if (href && !active) {
    return (
      <Link href={href} className={cn('flex items-center gap-1 hover:text-gray-900 dark:hover:text-gray-100 transition-colors', className)}>
        {content}
      </Link>
    );
  }

  return (
    <span className={cn('flex items-center gap-1', active && 'font-medium text-gray-800 dark:text-gray-200', className)} aria-current={active ? 'page' : undefined}>
      {content}
    </span>
  );
};
