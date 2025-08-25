'use client';
import React from 'react';

import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';
import { ArrowRightIcon, FolderIcon, PageIcon } from '@components/reusable/Icons';

const CardComponent = ({ children, title, description }: { children: React.ReactNode; title: string; description: React.ReactNode }) => {
  return (
    <div className="grid border border-gray-100 dark:border-gray-800">
      {/* card header */}
      <div className="px-6 py-8">{children}</div>
      {/* card body */}
      <fieldset className="flex flex-col border text-gray-800 dark:text-gray-100 border-gray-100 dark:border-gray-800 px-6 py-5">
        <legend className="text-xs font-semibold md:text-sm">{title}</legend>
        <span className="text-sm">{description}</span>
      </fieldset>
      {/* card footer */}
      <div className="flex justify-center items-center gap-x-3 py-2 border-t border-gray-100 dark:border-gray-800 text-gray-800 dark:text-gray-100">
        <span>Footer</span>
      </div>
    </div>
  );
};

const BreadcrumbPage = () => {
  // Basic items
  const basicItems: BreadcrumbProps['items'] = [
    { title: 'Dashboard', path: '/' },
    { title: 'Components', path: '/components' },
    { title: 'Breadcrumb', path: '/components/breadcrumb' }
  ];

  // With icons for each item
  const iconItems: BreadcrumbProps['items'] = [
    { title: 'Home', path: '/', icon: <PageIcon /> },
    { title: 'Components', path: 'components', icon: <FolderIcon /> },
    { title: 'Breadcrumb', icon: <PageIcon /> }
  ];

  // Mixed absolute and relative paths (normalization + reset on absolute)
  const absoluteRelativeItems: BreadcrumbProps['items'] = [
    { title: 'Home', path: '/' },
    { title: 'Components', path: '/components' }, // absolute → resets to /components
    { title: 'Accordion', path: 'accordion' }, // → /components/accordion
    { title: 'Docs', path: '/docs' }, // absolute → resets to /docs
    { title: 'API', path: 'api' }, // → /docs/api
    { title: 'Details' }
  ];

  // Root-only jump example
  const rootOnlyItems: BreadcrumbProps['items'] = [{ title: 'Home', path: '/' }, { title: 'Root', path: '/' }, { title: 'Current Page' }];

  // Custom item renderer: link non-last items using computed fullPath, style last item
  const customRender: BreadcrumbProps['itemRender'] = (route, index, routes) => {
    const isLast = index === routes.length - 1;
    if (isLast) {
      return <span className="font-semibold text-gray-800 dark:text-gray-100">{route.title}</span>;
    }
    // Use route.fullPath provided by Breadcrumb normalization
    return (
      <a href={route.fullPath} className="text-blue-600 hover:underline flex items-center gap-1">
        {route.icon && <span className="text-lg">{route.icon}</span>}
        {route.title}
      </a>
    );
  };

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex flex-row justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Breadcrumb</h1>
        <Breadcrumb items={basicItems} />
      </div>
      <div className="flex flex-col gap-y-6">
        {/* box container */}
        <div className="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 dark:bg-white/[0.03]">
          {/* box header */}
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">Examples</h3>
          </div>

          {/* box body */}
          <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardComponent title="Basic Usage" description="The simplest use">
              <Breadcrumb items={basicItems} />
            </CardComponent>
            <CardComponent title="With Icons" description="Add an optional icon per item. The icon appears before the title.">
              <Breadcrumb items={iconItems} />
            </CardComponent>
            <CardComponent title="Custom Separator" description="Customize the separator via the <code>separator</code> prop.">
              <Breadcrumb items={basicItems} separator={<ArrowRightIcon />} />
            </CardComponent>
            <CardComponent
              title="Custom Item Render"
              description={
                <span className="text-gray-800 dark:text-white/90">
                  Use <code>itemRender</code> to fully control how each item is rendered, similar to Ant Design&apos;s API.
                </span>
              }
            >
              <Breadcrumb items={iconItems} itemRender={customRender} />
            </CardComponent>
            <CardComponent
              title="Absolute and Relative Paths"
              description={
                <span className="text-gray-800 dark:text-white/90">
                  Relative segments append to the current path; absolute paths starting with <code>/</code> reset the accumulated path. A root <code>/</code> represents the homepage.
                </span>
              }
            >
              <Breadcrumb items={absoluteRelativeItems} separator="/" />
            </CardComponent>
            <CardComponent
              title="Root Reset"
              description={
                <span className="text-gray-800 dark:text-white/90">
                  Using <code>path=&quot;/&quot;</code> resets the breadcrumb to the site root.
                </span>
              }
            >
              <Breadcrumb items={rootOnlyItems} />
            </CardComponent>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 dark:bg-white/[0.03]">
          {/* box header */}
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">Props</h3>
          </div>

          {/* box body */}
          <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6 grid grid-cols-1">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
                <tr>
                  <th className="text-left p-3 font-semibold">Prop</th>
                  <th className="text-left p-3 font-semibold">Description</th>
                  <th className="text-left p-3 font-semibold">Type</th>
                  <th className="text-left p-3 font-semibold">Default</th>
                </tr>
              </thead>
              <tbody className="text-gray-500 dark:text-gray-300">
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <td className="p-3 font-medium">items</td>
                  <td className="p-3">
                    List of breadcrumb items. Each item may include <code>title</code>, optional <code>path</code>, optional <code>icon</code>.
                  </td>
                  <td className="p-3">{`Array<{ title: ReactNode | string; path?: string; icon?: ReactNode; }>`}</td>
                  <td className="p-3">-</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <td className="p-3 font-medium">separator</td>
                  <td className="p-3">Custom separator between items.</td>
                  <td className="p-3">ReactNode</td>
                  <td className="p-3">
                    <code>/</code>
                  </td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <td className="p-3 font-medium">itemRender</td>
                  <td className="p-3">
                    Custom renderer for each item. Receives <code>(route, index, routes, paths)</code>. Use <code>route.fullPath</code> to link.
                  </td>
                  <td className="p-3">(route, index, routes, paths) =&gt; ReactNode</td>
                  <td className="p-3">-</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <td className="p-3 font-medium">className</td>
                  <td className="p-3">Additional class names for the container.</td>
                  <td className="p-3">string</td>
                  <td className="p-3">-</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <td className="p-3 font-medium">ariaLabel</td>
                  <td className="p-3">
                    Aria label for the <code>nav</code> region.
                  </td>
                  <td className="p-3">string</td>
                  <td className="p-3">
                    <code>Breadcrumb</code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbPage;
