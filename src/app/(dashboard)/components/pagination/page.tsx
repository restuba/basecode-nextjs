'use client';

import { useState } from 'react';

import Pagination from '@components/reusable/Pagination';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="mb-4 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">{children}</div>
    </div>
  );
}

export default function PaginationExamplePage() {
  const [basic, setBasic] = useState({ page: 1, size: 10 });
  const [advanced, setAdvanced] = useState({ page: 1, size: 20 });

  return (
    <div className="max-w-4xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Pagination</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Standalone pagination component.</p>

      <Section title="Basic">
        <Pagination current={basic.page} pageSize={basic.size} total={200} onChange={(p, s) => setBasic({ page: p, size: s })} />
      </Section>

      <Section title="With Size Changer & Quick Jumper">
        <Pagination
          current={advanced.page}
          pageSize={advanced.size}
          total={500}
          showSizeChanger
          showQuickJumper
          showTotal={(total, [from, to]) => `${from}-${to} of ${total} items`}
          onChange={(p, s) => setAdvanced({ page: p, size: s })}
        />
      </Section>

      <Section title="Few Pages">
        <Pagination current={1} pageSize={10} total={30} onChange={() => {}} />
      </Section>

      <Section title="Empty">
        <Pagination current={1} pageSize={10} total={0} onChange={() => {}} />
      </Section>
    </div>
  );
}
