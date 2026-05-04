'use client';

import { useState } from 'react';

import Button from '@components/reusable/Button';
import { DownloadIcon, EditIcon, FilterOutlinedIcon, PlusIcon, SearchIcon } from '@components/reusable/Icons';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export default function ButtonExamplePage() {
  const [loading, setLoading] = useState(false);

  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Button</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Reusable button with type, variant, color, size, shape, icon, loading and block options.</p>

      <Section title="Type (btnType)">
        <Button btnType="primary">Primary</Button>
        <Button btnType="default">Default</Button>
        <Button btnType="dashed">Dashed</Button>
        <Button btnType="text">Text</Button>
        <Button btnType="link">Link</Button>
      </Section>

      <Section title="Color × Outlined">
        <Button color="primary" variant="outlined">
          Primary
        </Button>
        <Button color="danger" variant="outlined">
          Danger
        </Button>
        <Button color="default" variant="outlined">
          Default
        </Button>
      </Section>

      <Section title="Color × Filled">
        <Button color="primary" variant="filled">
          Primary
        </Button>
        <Button color="danger" variant="filled">
          Danger
        </Button>
        <Button color="default" variant="filled">
          Default
        </Button>
      </Section>

      <Section title="Color × Text">
        <Button color="primary" variant="text">
          Primary
        </Button>
        <Button color="danger" variant="text">
          Danger
        </Button>
        <Button color="default" variant="text">
          Default
        </Button>
      </Section>

      <Section title="Size">
        <Button btnType="primary" size="small">
          Small
        </Button>
        <Button btnType="primary" size="medium">
          Medium
        </Button>
        <Button btnType="primary" size="large">
          Large
        </Button>
      </Section>

      <Section title="Shape">
        <Button btnType="primary" shape="default">
          Default
        </Button>
        <Button btnType="primary" shape="round">
          Round
        </Button>
        <Button btnType="primary" shape="circle" icon={<PlusIcon size={14} />} />
      </Section>

      <Section title="Icon (start)">
        <Button btnType="primary" icon={<PlusIcon size={14} />}>
          Add New
        </Button>
        <Button icon={<SearchIcon size={14} />}>Search</Button>
        <Button btnType="dashed" icon={<PlusIcon size={14} />}>
          Add Item
        </Button>
        <Button color="danger" variant="outlined" icon={<FilterOutlinedIcon />}>
          Delete
        </Button>
      </Section>

      <Section title="Icon (end)">
        <Button icon={<DownloadIcon size={14} />} iconPlacement="end">
          Export
        </Button>
        <Button btnType="primary" icon={<EditIcon size={14} />} iconPlacement="end">
          Edit
        </Button>
      </Section>

      <Section title="Icon only">
        <Button btnType="primary" icon={<PlusIcon size={14} />} />
        <Button icon={<SearchIcon size={14} />} />
        <Button btnType="text" icon={<EditIcon size={14} />} />
      </Section>

      <Section title="Loading">
        <Button btnType="primary" loading>
          Saving...
        </Button>
        <Button loading>Loading</Button>
        <Button btnType="primary" loading={loading} onClick={simulateLoading}>
          {loading ? 'Submitting...' : 'Click to Load (2s)'}
        </Button>
      </Section>

      <Section title="Disabled">
        <Button btnType="primary" disabled>
          Primary
        </Button>
        <Button disabled>Default</Button>
        <Button btnType="dashed" disabled>
          Dashed
        </Button>
      </Section>

      <div className="mb-8">
        <h2 className="mb-3 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Block (full width)</h2>
        <div className="flex max-w-sm flex-col gap-3">
          <Button btnType="primary" block>
            Primary Block
          </Button>
          <Button block>Default Block</Button>
          <Button btnType="dashed" block icon={<PlusIcon size={14} />}>
            Add Item
          </Button>
        </div>
      </div>
    </div>
  );
}
