import React from 'react';

/**
 * Represents a single breadcrumb item.
 */
export interface BreadcrumbItemType {
  /** URL path for this item. Supports relative ('components') or absolute ('/components') paths */
  path?: string;
  /** Label or custom React node to render */
  title: React.ReactNode;
  /** Optional icon rendered before the title */
  icon?: React.ReactNode;
  /** Optional nested items for dropdown menus (future extensibility) */
  children?: BreadcrumbItemType[];
}

/**
 * Props for the Breadcrumb component.
 */
export interface BreadcrumbProps {
  /** List of breadcrumb items */
  items: BreadcrumbItemType[];
  /** Custom separator between items. Defaults to '/' */
  separator?: React.ReactNode;
  /** Custom render function for each item */
  itemRender?: (route: BreadcrumbItemType & { fullPath?: string }, index: number, routes: (BreadcrumbItemType & { fullPath?: string })[], paths: string[]) => React.ReactNode;
  /** Additional class names for the container */
  className?: string;
  /** Accessible label for the nav region */
  ariaLabel?: string;
}

/**
 * Props for individual Breadcrumb.Item component.
 */
export interface BreadcrumbItemProps {
  /** URL path for this item */
  href?: string;
  /** Optional icon rendered before the title */
  icon?: React.ReactNode;
  /** Whether this is the current/active page */
  active?: boolean;
  /** Additional class names */
  className?: string;
  /** Content of the breadcrumb item */
  children: React.ReactNode;
}

/**
 * Props for Breadcrumb.Separator component.
 */
export interface BreadcrumbSeparatorProps {
  /** Custom separator content */
  children?: React.ReactNode;
  /** Additional class names */
  className?: string;
}
