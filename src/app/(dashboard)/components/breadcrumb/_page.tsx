'use client';
import React from 'react';

import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';
import { ArrowRightIcon, FolderIcon, PageIcon } from '@components/reusable/Icons';

export default function BreadcrumbPage() {
  // Basic items
  const basicItems: BreadcrumbProps['items'] = [{ title: 'Home', path: '/' }, { title: 'Components', path: 'components' }, { title: 'Breadcrumb' }];

  // With icons for each item
  const iconItems: BreadcrumbProps['items'] = [
    { title: 'Home', path: '/', icon: <PageIcon /> },
    { title: 'Components', path: 'components', icon: <FolderIcon /> },
    { title: 'Accordion', icon: <PageIcon /> }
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
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Breadcrumb</h1>
        <Breadcrumb items={basicItems} />
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Basic Usage</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Displays the current location within a hierarchy and allows navigation back to higher levels.</p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={basicItems} />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/' },
  { title: 'Components', path: 'components' },
  { title: 'Accordion' }
];

export default function Example() {
  return <Breadcrumb items={items} />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">With Icons</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Add an optional icon per item. The icon appears before the title.</p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={iconItems} />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';
import { PageIcon, FolderIcon } from '@components/reusable/Icons';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/', icon: <PageIcon width={14} height={14} /> },
  { title: 'Components', path: 'components', icon: <FolderIcon width={14} height={14} /> },
  { title: 'Accordion', icon: <PageIcon width={14} height={14} /> }
];

export default function Example() {
  return <Breadcrumb items={items} />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Custom Separator</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Customize the separator via the <code>separator</code> prop.
        </p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={basicItems} separator={<ArrowRightIcon />} />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';
import { ArrowRightIcon } from '@components/reusable/Icons';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/' },
  { title: 'Components', path: 'components' },
  { title: 'Accordion' }
];

export default function Example() {
  return <Breadcrumb items={items} separator={<ArrowRightIcon className="w-3 h-3" />} />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Custom Item Render</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Use <code>itemRender</code> to fully control how each item is rendered, similar to Ant Design&apos;s API.
        </p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={iconItems} itemRender={customRender} />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/' },
  { title: 'Components', path: 'components' },
  { title: 'Accordion' }
];

const itemRender: BreadcrumbProps['itemRender'] = (route, index, routes) => {
  const isLast = index === routes.length - 1;
  return isLast ? (
    <span className="font-semibold">{route.title}</span>
  ) : (
    <a href={route.fullPath}>{route.title}</a>
  );
};

export default function Example() {
  return <Breadcrumb items={items} itemRender={itemRender} />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Absolute and Relative Paths</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Relative segments append to the current path; absolute paths starting with <code>/</code> reset the accumulated path. A root <code>/</code> represents the homepage.
        </p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={absoluteRelativeItems} separator="/" />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/' },
  { title: 'Components', path: '/components' },
  { title: 'Accordion', path: 'accordion' },
  { title: 'Docs', path: '/docs' },
  { title: 'API', path: 'api' },
  { title: 'Details' }
];

export default function Example() {
  return <Breadcrumb items={items} separator="/" />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Root Reset</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Using <code>path=&quot;/&quot;</code> resets the breadcrumb to the site root.
        </p>
        <div className="rounded-md border p-4">
          <Breadcrumb items={rootOnlyItems} />
        </div>
        <pre className="mt-3 rounded-md border bg-gray-50 dark:bg-gray-900 p-4 overflow-auto text-xs">
          <code>{`import Breadcrumb, { BreadcrumbProps } from '@components/reusable/Breadcrumb';

const items: BreadcrumbProps['items'] = [
  { title: 'Home', path: '/' },
  { title: 'Root', path: '/' },
  { title: 'Current Page' }
];

export default function Example() {
  return <Breadcrumb items={items} />;
}`}</code>
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Props</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Modeled after Ant Design&apos;s Breadcrumb API with some adjustments for Next.js. See reference:{' '}
          <a className="text-blue-600 hover:underline" href="https://ant.design/components/breadcrumb" target="_blank" rel="noreferrer">
            Ant Design Breadcrumb
          </a>
          .
        </p>
        <div className="overflow-x-auto rounded-md border">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="text-left p-3 font-semibold">Prop</th>
                <th className="text-left p-3 font-semibold">Description</th>
                <th className="text-left p-3 font-semibold">Type</th>
                <th className="text-left p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3 font-medium">items</td>
                <td className="p-3">
                  List of breadcrumb items. Each item may include <code>title</code>, optional <code>path</code>, optional <code>icon</code>.
                </td>
                <td className="p-3">{`Array<{ title: ReactNode | string; path?: string; icon?: ReactNode; }>`}</td>
                <td className="p-3">-</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-medium">separator</td>
                <td className="p-3">Custom separator between items.</td>
                <td className="p-3">ReactNode</td>
                <td className="p-3">
                  <code>/</code>
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-medium">itemRender</td>
                <td className="p-3">
                  Custom renderer for each item. Receives <code>(route, index, routes, paths)</code>. Use <code>route.fullPath</code> to link.
                </td>
                <td className="p-3">(route, index, routes, paths) =&gt; ReactNode</td>
                <td className="p-3">-</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-medium">className</td>
                <td className="p-3">Additional class names for the container.</td>
                <td className="p-3">string</td>
                <td className="p-3">-</td>
              </tr>
              <tr className="border-t">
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
      </section>
    </div>
  );
}
