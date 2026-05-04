'use client';

import { useState } from 'react';

import Chip from '@components/reusable/Chip';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="mb-4 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="flex flex-wrap gap-3 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">{children}</div>
    </div>
  );
}

function UserAvatar({ name }: { name: string }) {
  return <span className="flex h-full w-full items-center justify-center rounded-full bg-gray-300 text-[10px] font-bold text-white dark:bg-gray-600">{name[0]}</span>;
}

export default function ChipExamplePage() {
  const [chips, setChips] = useState(['React', 'TypeScript', 'Tailwind', 'Next.js']);

  const onDelete = (label: string) => setChips(prev => prev.filter(c => c !== label));

  return (
    <div className="max-w-3xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Chip</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Compact elements for tags, selections, and filters.</p>

      <Section title="Filled">
        <Chip label="Default" />
        <Chip label="Primary" color="primary" />
        <Chip label="Success" color="success" />
        <Chip label="Error" color="error" />
        <Chip label="Warning" color="warning" />
        <Chip label="Info" color="info" />
      </Section>

      <Section title="Outlined">
        <Chip label="Default" variant="outlined" />
        <Chip label="Primary" variant="outlined" color="primary" />
        <Chip label="Success" variant="outlined" color="success" />
        <Chip label="Error" variant="outlined" color="error" />
        <Chip label="Warning" variant="outlined" color="warning" />
        <Chip label="Info" variant="outlined" color="info" />
      </Section>

      <Section title="Sizes">
        <Chip label="Small" size="small" />
        <Chip label="Medium" size="medium" />
        <Chip label="Small Primary" size="small" color="primary" />
        <Chip label="Medium Primary" size="medium" color="primary" />
      </Section>

      <Section title="Deletable">
        {chips.map(chip => (
          <Chip key={chip} label={chip} color="primary" onDelete={() => onDelete(chip)} />
        ))}
        {chips.length === 0 && <span className="text-sm text-gray-400">All chips deleted</span>}
      </Section>

      <Section title="Clickable">
        <Chip label="Click me" onClick={() => alert('Clicked!')} />
        <Chip label="Primary clickable" color="primary" onClick={() => alert('Primary!')} />
        <Chip label="Outlined clickable" variant="outlined" color="success" onClick={() => alert('Success!')} />
      </Section>

      <Section title="With Avatar">
        <Chip label="John" avatar={<UserAvatar name="John" />} />
        <Chip label="Jane" avatar={<UserAvatar name="Jane" />} color="primary" onDelete={() => {}} />
        <Chip label="Bob" avatar={<UserAvatar name="Bob" />} variant="outlined" />
      </Section>

      <Section title="Disabled">
        <Chip label="Disabled filled" disabled />
        <Chip label="Disabled outlined" variant="outlined" disabled />
        <Chip label="Disabled clickable" onClick={() => {}} disabled />
        <Chip label="Disabled deletable" onDelete={() => {}} disabled />
      </Section>
    </div>
  );
}
