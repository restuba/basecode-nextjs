'use client';

import React, { useState } from 'react';

import Table from '@components/reusable/Table';
import type { ColumnType, TableProps } from '@components/reusable/Table';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  tags?: string[];
  description?: string;
}

const sampleData: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['developer', 'nice'],
    description: 'My name is John Brown, I am 32 years old.'
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['designer'],
    description: 'My name is Jim Green, I am 42 years old.'
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 28,
    address: 'Sydney No. 1 Lake Park',
    tags: ['teacher', 'cool'],
    description: 'My name is Joe Black, I am 28 years old.'
  },
  {
    key: '4',
    name: 'Jane Doe',
    age: 35,
    address: 'Tokyo No. 1 Lake Park',
    tags: ['manager'],
    description: 'My name is Jane Doe, I am 35 years old.'
  },
  {
    key: '5',
    name: 'Bob Wilson',
    age: 45,
    address: 'Paris No. 1 Lake Park',
    tags: ['ceo'],
    description: 'My name is Bob Wilson, I am 45 years old.'
  }
];

const columns: ColumnType<DataType>[] = [
  { title: 'Name', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
  { title: 'Age', dataIndex: 'age', key: 'age', sorter: (a, b) => a.age - b.age, align: 'center' },
  { title: 'Address', dataIndex: 'address', key: 'address', ellipsis: true },
  {
    title: 'Tags',
    dataIndex: 'tags',
    key: 'tags',
    render: (tags: unknown) => (
      <div className="flex gap-1">
        {((tags as string[]) || []).map(tag => (
          <span key={tag} className="px-2 py-0.5 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded">
            {tag}
          </span>
        ))}
      </div>
    )
  }
];

const codeExamples = {
  basic: `import Table from '@components/reusable/Table';
import type { ColumnType } from '@components/reusable/Table';

const columns: ColumnType<DataType>[] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
];

const data = [
  { key: '1', name: 'John', age: 32, address: 'New York' },
  { key: '2', name: 'Jane', age: 28, address: 'London' },
];

<Table columns={columns} dataSource={data} />`,

  selection: `const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

const rowSelection = {
  selectedRowKeys,
  onChange: (keys: React.Key[], rows: DataType[]) => {
    setSelectedRowKeys(keys);
  },
};

<Table 
  columns={columns} 
  dataSource={data} 
  rowSelection={rowSelection} 
/>`,
  expandable: `const expandable = {
  expandedRowRender: (record: DataType) => (
    <p>{record.description}</p>
  ),
  rowExpandable: (record: DataType) => record.name !== 'Not Expandable',
};

<Table 
  columns={columns} 
  dataSource={data} 
  expandable={expandable} 
/>`,
  sorting: `const columns: ColumnType<DataType>[] = [
  { 
    title: 'Name', 
    dataIndex: 'name', 
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  { 
    title: 'Age', 
    dataIndex: 'age', 
    sorter: (a, b) => a.age - b.age,
    defaultSortOrder: 'descend',
  },
];

<Table columns={columns} dataSource={data} />`,
  bordered: `<Table 
  columns={columns} 
  dataSource={data} 
  bordered 
/>`,
  size: `// Large
<Table columns={columns} dataSource={data} size="large" />

// Middle (default)
<Table columns={columns} dataSource={data} size="middle" />

// Small
<Table columns={columns} dataSource={data} size="small" />`,
  loading: `<Table 
  columns={columns} 
  dataSource={data} 
  loading={true} 
/>`,
  scroll: `<Table 
  columns={columns} 
  dataSource={data} 
  scroll={{ x: 1000, y: 300 }} 
/>`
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

const DemoCard = ({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) => (
  <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 space-y-4">
    <div>
      <h3 className="font-medium text-zinc-800 dark:text-zinc-200">{title}</h3>
      {description && <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{description}</p>}
    </div>
    <div className="pt-2">{children}</div>
  </div>
);

export default function TableDocPage() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const rowSelection: TableProps<DataType>['rowSelection'] = {
    selectedRowKeys,
    onChange: keys => setSelectedRowKeys(keys)
  };

  const expandable: TableProps<DataType>['expandable'] = {
    expandedRowRender: record => <p className="text-gray-600 dark:text-gray-400">{record.description}</p>
  };

  return (
    <div className="container max-w-5xl py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Table</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">A table displays rows of data with support for sorting, selection, expansion, and more.</p>
      </div>

      {/* When to Use */}
      <Section title="When To Use">
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>To display a collection of structured data</li>
          <li>To sort, search, paginate, and filter data</li>
          <li>When you need row selection or expandable rows</li>
        </ul>
      </Section>

      {/* Live Demos */}
      <Section title="Live Demo">
        <div className="space-y-6">
          <DemoCard title="Basic Table" description="Simple table with columns and data">
            <Table columns={columns} dataSource={sampleData} />
          </DemoCard>

          <DemoCard title="Bordered Table" description="Table with all borders visible">
            <Table columns={columns} dataSource={sampleData} bordered />
          </DemoCard>

          <DemoCard title="Row Selection" description="Select rows with checkboxes">
            <Table columns={columns} dataSource={sampleData} rowSelection={rowSelection} />
            <p className="mt-2 text-sm text-zinc-500">Selected: {selectedRowKeys.join(', ') || 'None'}</p>
          </DemoCard>

          <DemoCard title="Expandable Rows" description="Click the arrow to expand row details">
            <Table columns={columns} dataSource={sampleData} expandable={expandable} />
          </DemoCard>

          <DemoCard title="Loading State" description="Show loading spinner">
            <Table columns={columns} dataSource={sampleData} loading />
          </DemoCard>

          <DemoCard title="Small Size" description="Compact table with smaller padding">
            <Table columns={columns} dataSource={sampleData} size="small" bordered />
          </DemoCard>

          <DemoCard title="With Footer" description="Table with custom footer">
            <Table columns={columns} dataSource={sampleData} footer={data => <span>Total: {data.length} items</span>} />
          </DemoCard>
        </div>
      </Section>

      {/* Code Examples */}
      <Section title="Basic Usage">
        <CodeBlock code={codeExamples.basic} title="Basic Table" />
      </Section>

      <Section title="Row Selection">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Add checkbox/radio selection to rows using the <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">rowSelection</code> prop.
        </p>
        <CodeBlock code={codeExamples.selection} title="Row Selection" />
      </Section>

      <Section title="Expandable Rows">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Show additional content when a row is expanded.</p>
        <CodeBlock code={codeExamples.expandable} title="Expandable" />
      </Section>

      <Section title="Sorting">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Enable column sorting by adding a <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">sorter</code> function to columns.
        </p>
        <CodeBlock code={codeExamples.sorting} title="Sorting" />
      </Section>

      <Section title="Bordered">
        <CodeBlock code={codeExamples.bordered} title="Bordered Table" />
      </Section>

      <Section title="Size">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Three sizes available: <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">large</code>,{' '}
          <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">middle</code>, <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">small</code>.
        </p>
        <CodeBlock code={codeExamples.size} title="Table Sizes" />
      </Section>

      {/* API Reference */}
      <Section title="API Reference">
        <div className="space-y-8">
          {/* Table Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Table Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">bordered</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Show all table borders</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">columns</td>
                    <td className="py-3 px-4 font-mono text-xs">ColumnType[]</td>
                    <td className="py-3 px-4 font-mono text-xs">[]</td>
                    <td className="py-3 px-4">Columns configuration</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">dataSource</td>
                    <td className="py-3 px-4 font-mono text-xs">T[]</td>
                    <td className="py-3 px-4 font-mono text-xs">[]</td>
                    <td className="py-3 px-4">Data array to display</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">expandable</td>
                    <td className="py-3 px-4 font-mono text-xs">ExpandableConfig</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Expandable row configuration</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">footer</td>
                    <td className="py-3 px-4 font-mono text-xs">(data) =&gt; ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Table footer renderer</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">loading</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Loading state</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">rowClassName</td>
                    <td className="py-3 px-4 font-mono text-xs">(record, index) =&gt; string</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Row className function</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">rowSelection</td>
                    <td className="py-3 px-4 font-mono text-xs">RowSelectionConfig</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Row selection configuration</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">rowHoverable</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">true</td>
                    <td className="py-3 px-4">Enable row hover effect</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">scroll</td>
                    <td className="py-3 px-4 font-mono text-xs">ScrollConfig</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Scroll configuration</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">showHeader</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">true</td>
                    <td className="py-3 px-4">Show table header</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">size</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;large&apos; | &apos;middle&apos; | &apos;small&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;middle&apos;</td>
                    <td className="py-3 px-4">Table size</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">sticky</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | StickyConfig</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Sticky header</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">tableLayout</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;auto&apos; | &apos;fixed&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;auto&apos;</td>
                    <td className="py-3 px-4">Table layout algorithm</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">rowKey</td>
                    <td className="py-3 px-4 font-mono text-xs">string | (record) =&gt; Key</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;key&apos;</td>
                    <td className="py-3 px-4">Row key field or function</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Column Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Column Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">align</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;left&apos; | &apos;right&apos; | &apos;center&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;left&apos;</td>
                    <td className="py-3 px-4">Column alignment</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">dataIndex</td>
                    <td className="py-3 px-4 font-mono text-xs">string | string[]</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Field name in data</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">ellipsis</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &#123; showTitle?: boolean &#125;</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Ellipsis cell content</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">fixed</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &apos;start&apos; | &apos;end&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Fixed column position</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">render</td>
                    <td className="py-3 px-4 font-mono text-xs">(value, record, index) =&gt; ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Custom cell renderer</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">sorter</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | (a, b) =&gt; number</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Enable sorting</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">title</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode | Function</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Column title</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">width</td>
                    <td className="py-3 px-4 font-mono text-xs">string | number</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Column width</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">onCell</td>
                    <td className="py-3 px-4 font-mono text-xs">(record, index) =&gt; HTMLAttributes</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Props on per cell</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RowSelection Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">RowSelection Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">selectedRowKeys</td>
                    <td className="py-3 px-4 font-mono text-xs">Key[]</td>
                    <td className="py-3 px-4">Controlled selected row keys</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">type</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;checkbox&apos; | &apos;radio&apos;</td>
                    <td className="py-3 px-4">Selection type</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">onChange</td>
                    <td className="py-3 px-4 font-mono text-xs">(keys, rows) =&gt; void</td>
                    <td className="py-3 px-4">Selection change callback</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">onSelect</td>
                    <td className="py-3 px-4 font-mono text-xs">(record, selected, rows) =&gt; void</td>
                    <td className="py-3 px-4">Single row select callback</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">getCheckboxProps</td>
                    <td className="py-3 px-4 font-mono text-xs">(record) =&gt; &#123; disabled?, name? &#125;</td>
                    <td className="py-3 px-4">Checkbox props per row</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Expandable Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Expandable Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">expandedRowRender</td>
                    <td className="py-3 px-4 font-mono text-xs">(record, index, indent, expanded) =&gt; ReactNode</td>
                    <td className="py-3 px-4">Expanded row content renderer</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">expandedRowKeys</td>
                    <td className="py-3 px-4 font-mono text-xs">Key[]</td>
                    <td className="py-3 px-4">Controlled expanded row keys</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">rowExpandable</td>
                    <td className="py-3 px-4 font-mono text-xs">(record) =&gt; boolean</td>
                    <td className="py-3 px-4">Row expandable condition</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">onExpand</td>
                    <td className="py-3 px-4 font-mono text-xs">(expanded, record) =&gt; void</td>
                    <td className="py-3 px-4">Expand state change callback</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
