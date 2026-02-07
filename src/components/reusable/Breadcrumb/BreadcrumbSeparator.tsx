'use client';

import React from 'react';

import cn from '@helpers/cn';

import { BreadcrumbSeparatorProps } from './interface';

/**
 * Separator component between breadcrumb items.
 */
export const BreadcrumbSeparator: React.FC<BreadcrumbSeparatorProps> = ({ children = '/', className }) => {
  return (
    <li aria-hidden="true" role="presentation" className={cn('mx-2 text-gray-500 select-none', className)}>
      {children}
    </li>
  );
};
