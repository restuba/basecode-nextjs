'use client';

import { useState } from 'react';

import Select from '@components/reusable/Select';

const statusOptions = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Pending', value: 'pending' },
  { label: 'Suspended', value: 'suspended', disabled: true }
];

const cityOptions = [
  { label: 'Jakarta', value: 'jakarta' },
  { label: 'Surabaya', value: 'surabaya' },
  { label: 'Bandung', value: 'bandung' },
  { label: 'Medan', value: 'medan' },
  { label: 'Semarang', value: 'semarang' },
  { label: 'Makassar', value: 'makassar' },
  { label: 'Yogyakarta', value: 'yogyakarta' }
];

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' },
  { label: 'Moderator', value: 'moderator' }
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="w-36 shrink-0 pt-2.5 text-xs text-gray-400">{label}</span>
      <div className="w-full max-w-xs">{children}</div>
    </div>
  );
}

export default function SelectExamplePage() {
  const [basic, setBasic] = useState<string | number>('');
  const [multi, setMulti] = useState<(string | number)[]>([]);

  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Select</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Single or multi-select with search, tags, clear, and dark mode.</p>

      <Section title="Basic">
        <Row label="Default">
          <Select options={statusOptions} placeholder="Select status" value={basic} onChange={v => setBasic(v as string)} />
        </Row>
        <Row label="With default value">
          <Select options={statusOptions} defaultValue="active" />
        </Row>
      </Section>

      <Section title="Size">
        <Row label="Small">
          <Select options={statusOptions} size="small" placeholder="Small" />
        </Row>
        <Row label="Medium">
          <Select options={statusOptions} size="medium" placeholder="Medium" />
        </Row>
        <Row label="Large">
          <Select options={statusOptions} size="large" placeholder="Large" />
        </Row>
      </Section>

      <Section title="Variant">
        <Row label="Outlined">
          <Select options={statusOptions} variant="outlined" placeholder="Outlined" />
        </Row>
        <Row label="Filled">
          <Select options={statusOptions} variant="filled" placeholder="Filled" />
        </Row>
        <Row label="Borderless">
          <Select options={statusOptions} variant="borderless" placeholder="Borderless" />
        </Row>
      </Section>

      <Section title="Status">
        <Row label="Error">
          <Select options={statusOptions} status="error" placeholder="Error" />
        </Row>
        <Row label="Warning">
          <Select options={statusOptions} status="warning" placeholder="Warning" />
        </Row>
      </Section>

      <Section title="Allow Clear">
        <Row label="Clearable">
          <Select options={statusOptions} allowClear defaultValue="active" />
        </Row>
      </Section>

      <Section title="Search">
        <Row label="Show search">
          <Select options={cityOptions} showSearch placeholder="Search city..." />
        </Row>
      </Section>

      <Section title="Multiple">
        <Row label="Multiple select">
          <Select options={roleOptions} mode="multiple" placeholder="Select roles" value={multi} onChange={v => setMulti(v as (string | number)[])} />
        </Row>
        <Row label="Max tag count">
          <Select options={roleOptions} mode="multiple" maxTagCount={2} defaultValue={['admin', 'editor', 'viewer']} placeholder="Max 2 tags shown" />
        </Row>
      </Section>

      <Section title="Disabled">
        <Row label="Disabled empty">
          <Select options={statusOptions} disabled placeholder="Disabled" />
        </Row>
        <Row label="Disabled with value">
          <Select options={statusOptions} disabled defaultValue="active" />
        </Row>
      </Section>
    </div>
  );
}
