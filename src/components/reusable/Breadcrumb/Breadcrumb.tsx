'use client';

import React from 'react';

import Link from 'next/link';

import cn from '@helpers/cn';

import { BreadcrumbItem } from './BreadcrumbItem';
import { BreadcrumbSeparator } from './BreadcrumbSeparator';
import { BreadcrumbProps, BreadcrumbItemType } from './interface';

/**
 * Accessible breadcrumb navigation component.
 *
 * Features:
 * - Builds normalized `fullPath` for each item from `path` segments
 * - Absolute paths (starting with '/') reset the accumulated segments
 * - Root path '/' resets to the homepage
 * - Semantic markup for screen readers
 * - Applies aria-current="page" to the last item
 */
const BreadcrumbComponent: React.FC<BreadcrumbProps> = ({ items, separator = '/', itemRender, className, ariaLabel = 'Breadcrumb' }) => {
  // Build full paths with normalization
  const accumulatedSegments: string[] = [];

  const mergedItems: (BreadcrumbItemType & { fullPath?: string })[] = items.map(item => {
    if (!item.path) {
      return item;
    }

    const original = String(item.path);
    const isAbsolute = original.startsWith('/');
    const normalized = original.replace(/^\/+|\/+$/g, '');

    if (isAbsolute) {
      accumulatedSegments.length = 0;
    }

    // Root path (e.g., '/')
    if (normalized.length === 0) {
      accumulatedSegments.length = 0;
      return { ...item, fullPath: '/' };
    }

    accumulatedSegments.push(normalized);
    return { ...item, fullPath: '/' + accumulatedSegments.join('/') };
  });

  const renderItem = (item: BreadcrumbItemType & { fullPath?: string }, index: number) => {
    const isLast = index === mergedItems.length - 1;

    // Custom render function
    if (itemRender) {
      return itemRender(item, index, mergedItems, [...accumulatedSegments]);
    }

    // Default rendering
    if (item.path && item.fullPath && !isLast) {
      return (
        <Link href={item.fullPath} className="flex items-center gap-1 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
          {item.icon && <span className="text-lg">{item.icon}</span>}
          {item.title}
        </Link>
      );
    }

    return (
      <span className="flex items-center gap-1 font-medium text-gray-800 dark:text-gray-200">
        {item.icon && <span className="text-lg">{item.icon}</span>}
        {item.title}
      </span>
    );
  };

  return (
    <nav className={cn('flex items-center text-sm text-gray-600 dark:text-gray-400', className)} aria-label={ariaLabel}>
      <ol className="flex items-center flex-wrap">
        {mergedItems.map((item, index) => {
          const isLast = index === mergedItems.length - 1;

          return (
            <React.Fragment key={index}>
              <li aria-current={isLast ? 'page' : undefined}>{renderItem(item, index)}</li>
              {!isLast && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

// Compound component pattern
type BreadcrumbType = typeof BreadcrumbComponent & {
  Item: typeof BreadcrumbItem;
  Separator: typeof BreadcrumbSeparator;
};

const Breadcrumb = BreadcrumbComponent as BreadcrumbType;
Breadcrumb.Item = BreadcrumbItem;
Breadcrumb.Separator = BreadcrumbSeparator;

export default Breadcrumb;
