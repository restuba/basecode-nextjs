'use client';

import React from 'react';

import Breadcrumb from '@components/reusable/Breadcrumb';
import type { BreadcrumbProps } from '@components/reusable/Breadcrumb';
import { ArrowRightIcon, FolderIcon, PageIcon } from '@components/reusable/Icons';

const codeExamples = {
  basic: `import Breadcrumb from '@components/reusable/Breadcrumb';

const items = [
  { title: 'Home', path: '/' },
  { title: 'Components', path: '/components' },
  { title: 'Breadcrumb' }
];

<Breadcrumb items={items} />`,
  withIcons: `const items = [
  { title: 'Home', path: '/', icon: <HomeIcon /> },
  { title: 'Components', path: 'components', icon: <FolderIcon /> },
  { title: 'Breadcrumb', icon: <PageIcon /> }
];

<Breadcrumb items={items} />`,
  customSeparator: `<Breadcrumb 
  items={items} 
  separator={<ArrowRightIcon />} 
/>

// Or with text
<Breadcrumb items={items} separator=">" />`,
  customRender: `const itemRender = (route, index, routes) => {
  const isLast = index === routes.length - 1;
  
  if (isLast) {
    return <span className="font-bold">{route.title}</span>;
  }
  
  return (
    <a href={route.fullPath} className="text-blue-600 hover:underline">
      {route.icon}
      {route.title}
    </a>
  );
};

<Breadcrumb items={items} itemRender={itemRender} />`,
  pathTypes: `// Absolute path - resets accumulated path
{ title: 'Home', path: '/' }           // → /
{ title: 'Docs', path: '/docs' }       // → /docs

// Relative path - appends to current path
{ title: 'API', path: 'api' }          // → /docs/api
{ title: 'Reference', path: 'ref' }    // → /docs/api/ref

// No path - just displays text (no link)
{ title: 'Current Page' }`,
  compound: `import { Breadcrumb } from '@components/reusable/Breadcrumb';

// Using compound components
<nav>
  <ol className="flex items-center">
    <li>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
    </li>
    <Breadcrumb.Separator />
    <li>
      <Breadcrumb.Item href="/components">Components</Breadcrumb.Item>
    </li>
    <Breadcrumb.Separator>→</Breadcrumb.Separator>
    <li>
      <Breadcrumb.Item active>Breadcrumb</Breadcrumb.Item>
    </li>
  </ol>
</nav>`
};

const CodeBlock = ({ code, title }: { code: string; title?: string }) => (
  <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
    {title && (
      <div className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{title}</span>
      </div>
    )}
    <pre className="p-4 bg-zinc-50 dark:bg-zinc-900 overflow-x-auto">
      <code className="text-sm text-zinc-800 dark:text-zinc-200">{code}</code>
    </pre>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">{title}</h2>
    {children}
  </section>
);

const DemoCard = ({ title, description, children }: { title: string; description?: React.ReactNode; children: React.ReactNode }) => (
  <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 space-y-4">
    <div>
      <h3 className="font-medium text-zinc-800 dark:text-zinc-200">{title}</h3>
      {description && <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{description}</p>}
    </div>
    <div className="pt-2">{children}</div>
  </div>
);

export default function BreadcrumbDocPage() {
  // Basic items
  const basicItems: BreadcrumbProps['items'] = [{ title: 'Home', path: '/' }, { title: 'Components', path: '/components' }, { title: 'Breadcrumb' }];

  // With icons
  const iconItems: BreadcrumbProps['items'] = [
    { title: 'Home', path: '/', icon: <PageIcon /> },
    { title: 'Components', path: 'components', icon: <FolderIcon /> },
    { title: 'Breadcrumb', icon: <PageIcon /> }
  ];

  // Mixed paths
  const mixedPathItems: BreadcrumbProps['items'] = [
    { title: 'Home', path: '/' },
    { title: 'Docs', path: '/docs' },
    { title: 'API', path: 'api' },
    { title: 'Reference', path: 'reference' },
    { title: 'Details' }
  ];

  // Custom render
  const customRender: BreadcrumbProps['itemRender'] = (route, index, routes) => {
    const isLast = index === routes.length - 1;
    if (isLast) {
      return <span className="font-semibold text-zinc-800 dark:text-zinc-100">{route.title}</span>;
    }
    return (
      <a href={route.fullPath} className="text-blue-600 hover:underline flex items-center gap-1">
        {route.icon && <span className="text-lg">{route.icon}</span>}
        {route.title}
      </a>
    );
  };

  return (
    <div className="container max-w-4xl py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Breadcrumb</h1>
          <Breadcrumb items={basicItems} />
        </div>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">A navigation component that shows the current location within a hierarchy.</p>
      </div>

      {/* When to Use */}
      <Section title="When To Use">
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>When the system has more than two layers in a hierarchy</li>
          <li>When you need to inform users of where they are</li>
          <li>When users may need to navigate back to a higher level</li>
        </ul>
      </Section>

      {/* Live Demo */}
      <Section title="Live Demo">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Basic" description="Simple breadcrumb with text links">
            <Breadcrumb items={basicItems} />
          </DemoCard>

          <DemoCard title="With Icons" description="Add icons before each item">
            <Breadcrumb items={iconItems} />
          </DemoCard>

          <DemoCard title="Custom Separator" description="Use custom separator between items">
            <Breadcrumb items={basicItems} separator={<ArrowRightIcon />} />
          </DemoCard>

          <DemoCard title="Custom Render" description="Full control over item rendering">
            <Breadcrumb items={iconItems} itemRender={customRender} />
          </DemoCard>

          <DemoCard title="Mixed Paths" description="Absolute and relative path handling">
            <Breadcrumb items={mixedPathItems} />
          </DemoCard>

          <DemoCard title="Text Separator" description="Simple text as separator">
            <Breadcrumb items={basicItems} separator="›" />
          </DemoCard>
        </div>
      </Section>

      {/* Basic Usage */}
      <Section title="Basic Usage">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Pass an array of items with <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">title</code> and optional{' '}
          <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">path</code>.
        </p>
        <CodeBlock code={codeExamples.basic} title="Basic Example" />
      </Section>

      {/* With Icons */}
      <Section title="With Icons">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Add an <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">icon</code> property to display icons before each item.
        </p>
        <CodeBlock code={codeExamples.withIcons} title="With Icons" />
      </Section>

      {/* Custom Separator */}
      <Section title="Custom Separator">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Use the <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">separator</code> prop to customize the divider between items.
        </p>
        <CodeBlock code={codeExamples.customSeparator} title="Custom Separator" />
      </Section>

      {/* Custom Render */}
      <Section title="Custom Item Render">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Use <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">itemRender</code> for full control over how each item is rendered.
        </p>
        <CodeBlock code={codeExamples.customRender} title="Custom Render Function" />
      </Section>

      {/* Path Types */}
      <Section title="Path Types">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          The component supports both absolute and relative paths. Absolute paths (starting with <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">/</code>) reset the
          accumulated path.
        </p>
        <CodeBlock code={codeExamples.pathTypes} title="Path Types" />
      </Section>

      {/* Compound Components */}
      <Section title="Compound Components">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          For more flexibility, use the compound component pattern with <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">Breadcrumb.Item</code> and{' '}
          <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">Breadcrumb.Separator</code>.
        </p>
        <CodeBlock code={codeExamples.compound} title="Compound Components" />
      </Section>

      {/* API Reference */}
      <Section title="API Reference">
        <div className="space-y-8">
          {/* Breadcrumb Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Breadcrumb Props</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Property</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Default</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Description</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-600 dark:text-zinc-400">
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">items</td>
                    <td className="py-3 px-4 font-mono text-xs">BreadcrumbItemType[]</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Array of breadcrumb items</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">separator</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;/&apos;</td>
                    <td className="py-3 px-4">Custom separator between items</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">itemRender</td>
                    <td className="py-3 px-4 font-mono text-xs">(route, index, routes, paths) =&gt; ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Custom render function for items</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">className</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Additional CSS classes</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">ariaLabel</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;Breadcrumb&apos;</td>
                    <td className="py-3 px-4">Accessible label for nav element</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* BreadcrumbItemType */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">BreadcrumbItemType</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Property</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Description</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-600 dark:text-zinc-400">
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">title</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4">Label or custom content to display</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">path</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4">URL path (absolute or relative)</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">icon</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4">Icon displayed before title</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">children</td>
                    <td className="py-3 px-4 font-mono text-xs">BreadcrumbItemType[]</td>
                    <td className="py-3 px-4">Nested items (for dropdown menus)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Breadcrumb.Item Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Breadcrumb.Item Props</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Property</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Default</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Description</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-600 dark:text-zinc-400">
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">href</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Link URL</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">icon</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Icon before content</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">active</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Whether this is the current page</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">className</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Additional CSS classes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Breadcrumb.Separator Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Breadcrumb.Separator Props</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Property</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Default</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Description</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-600 dark:text-zinc-400">
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">children</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;/&apos;</td>
                    <td className="py-3 px-4">Separator content</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">className</td>
                    <td className="py-3 px-4 font-mono text-xs">string</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Additional CSS classes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* Accessibility */}
      <Section title="Accessibility">
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>
            Uses semantic <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">&lt;nav&gt;</code> element with{' '}
            <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">aria-label</code>
          </li>
          <li>
            Ordered list <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">&lt;ol&gt;</code> for proper hierarchy
          </li>
          <li>
            Last item has <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">aria-current=&quot;page&quot;</code>
          </li>
          <li>
            Separators are hidden from screen readers with <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">aria-hidden</code>
          </li>
        </ul>
      </Section>
    </div>
  );
}
