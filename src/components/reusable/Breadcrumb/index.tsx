'use client';

import React from 'react';

import Link from 'next/link';

import cn from '@helpers/cn';

/**
 * Represents a single breadcrumb node.
 * - path: optional URL segment for this item. Supports:
 *   - relative segments: e.g., 'components' (will be appended)
 *   - absolute paths: e.g., '/components' (resets the accumulated segments)
 *   - root: '/' (represents home; resets to root)
 * - title: label or custom React node to render
 * - icon: optional icon rendered before the title
 * - children: optional nested items for future extensibility (not rendered by default)
 */
type BaseBreadcrumbItem = {
  path?: string;
  title: React.ReactNode | string;
  icon?: React.ReactNode;
  children?: BaseBreadcrumbItem[];
};

/**
 * Props for the Breadcrumb component.
 * - items: list of breadcrumb items (processed to include `fullPath` when `path` is provided)
 * - separator: node shown between items. Defaults to '/'
 * - itemRender: custom render function. Receives:
 *   - route: the current item (includes `fullPath` when `path` exists)
 *   - index: position in the list
 *   - routes: the merged list with `fullPath` computed
 *   - paths: the accumulated path segments up to the current item
 * - className: additional class names for the container
 * - ariaLabel: accessible label for the nav region
 */
export type BreadcrumbProps<T extends BaseBreadcrumbItem = BaseBreadcrumbItem> = {
  items: T[];
  separator?: React.ReactNode;
  itemRender?: (route: T & { fullPath?: string }, index: number, routes: (T & { fullPath?: string })[], paths: string[]) => React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

/**
 * Accessible breadcrumb navigation.
 * - Builds normalized `fullPath` for each item from `path` segments.
 * - Absolute paths (starting with '/') reset the accumulated segments.
 * - Root path '/' resets to the homepage.
 * - Renders semantic list markup <nav><ol><li>…</li></ol></nav> for screen readers.
 * - Applies aria-current="page" to the last item.
 */
const Breadcrumb = <T extends BaseBreadcrumbItem>({ items, separator = '/', itemRender, className = '', ariaLabel = 'Breadcrumb' }: BreadcrumbProps<T>) => {
  // Build full paths with normalization and support for absolute/relative segments
  const accumulatedSegments: string[] = [];
  const mergedItems: (T & { fullPath?: string })[] = items.map(item => {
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
      return { ...item, fullPath: '/' } as T & { fullPath?: string };
    }

    accumulatedSegments.push(normalized);
    return { ...item, fullPath: '/' + accumulatedSegments.join('/') } as T & { fullPath?: string };
  });

  return (
    <nav className={cn('flex items-center text-sm text-gray-600 dark:text-gray-400', className)} aria-label={ariaLabel}>
      <ol className="flex items-center flex-wrap">
        {mergedItems.map((item, index) => {
          const isLast = index === mergedItems.length - 1;

          const onGetContent = () => {
            if (itemRender) {
              return itemRender(item, index, mergedItems, accumulatedSegments);
            }

            if (item.path && item.fullPath && !isLast) {
              return (
                <Link href={item.fullPath} className="flex items-center gap-1 hover:brightness-110 transition-colors">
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

          const content = onGetContent();

          return (
            <React.Fragment key={index}>
              <li aria-current={isLast ? 'page' : undefined}>{content}</li>
              {!isLast && (
                <li aria-hidden="true" role="presentation" className="mx-2 text-gray-500 select-none">
                  {separator}
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
