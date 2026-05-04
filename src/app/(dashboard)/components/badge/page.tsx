'use client';

import Badge from '@components/reusable/Badge';
import Button from '@components/reusable/Button';
import { BellIcon, MailIcon } from '@components/reusable/Icons';

function Avatar({ label = 'U' }: { label?: string }) {
  return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-200 text-sm font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-200">{label}</div>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="flex flex-wrap items-end gap-6">{children}</div>
    </div>
  );
}

export default function BadgeExamplePage() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Badge</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">
        Count indicators, dots, and ribbons. Legacy capsule mode with <code>{'<Badge>label</Badge>'}</code> is preserved.
      </p>

      <Section title="Count">
        <Badge count={5}>
          <Avatar />
        </Badge>
        <Badge count={25}>
          <Avatar />
        </Badge>
        <Badge count={100} overflowCount={99}>
          <Avatar />
        </Badge>
        <Badge count={1000} overflowCount={999}>
          <Avatar />
        </Badge>
      </Section>

      <Section title="Dot">
        <Badge dot>
          <Avatar />
        </Badge>
        <Badge dot>
          <BellIcon />
        </Badge>
        <Badge dot>
          <MailIcon />
        </Badge>
        <Badge dot color="green">
          <Avatar />
        </Badge>
      </Section>

      <Section title="Show Zero">
        <Badge count={0}>
          <Avatar label="0" />
        </Badge>
        <Badge count={0} showZero>
          <Avatar label="0" />
        </Badge>
      </Section>

      <Section title="Size">
        <Badge count={5} size="default">
          <Avatar />
        </Badge>
        <Badge count={5} size="small">
          <Avatar />
        </Badge>
        <Badge count={99} size="small">
          <Avatar />
        </Badge>
      </Section>

      <Section title="Colors">
        <Badge count={8} color="red">
          <Avatar />
        </Badge>
        <Badge count={8} color="blue">
          <Avatar />
        </Badge>
        <Badge count={8} color="green">
          <Avatar />
        </Badge>
        <Badge count={8} color="yellow">
          <Avatar />
        </Badge>
        <Badge count={8} color="orange">
          <Avatar />
        </Badge>
        <Badge count={8} color="purple">
          <Avatar />
        </Badge>
        <Badge count={8} color="pink">
          <Avatar />
        </Badge>
        <Badge count={8} color="gray">
          <Avatar />
        </Badge>
      </Section>

      <Section title="Standalone (no children)">
        <Badge count={5} />
        <Badge count={25} />
        <Badge count={100} overflowCount={99} />
        <Badge count={5} color="green" />
        <Badge count={5} size="small" />
        <Badge dot />
        <Badge dot color="blue" />
      </Section>

      <Section title="With Button">
        <Badge count={3}>
          <Button icon={<BellIcon />}>Notifications</Button>
        </Badge>
        <Badge dot>
          <Button icon={<MailIcon />}>Messages</Button>
        </Badge>
        <Badge count={99} overflowCount={99} size="small">
          <Button icon={<BellIcon />} shape="circle" />
        </Badge>
      </Section>

      <Section title="Ribbon">
        <Badge.Ribbon text="New">
          <div className="w-[200px] rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <p className="font-medium text-gray-900 dark:text-gray-100">Card Title</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Card description here.</p>
          </div>
        </Badge.Ribbon>

        <Badge.Ribbon text="Hot" color="red">
          <div className="w-[200px] rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <p className="font-medium text-gray-900 dark:text-gray-100">Popular Item</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Trending right now.</p>
          </div>
        </Badge.Ribbon>

        <Badge.Ribbon text="Sale" color="green" placement="start">
          <div className="w-[200px] rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <p className="font-medium text-gray-900 dark:text-gray-100">Discounted</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Limited time offer.</p>
          </div>
        </Badge.Ribbon>
      </Section>

      <Section title="Legacy capsule">
        <Badge>Promo Spesial</Badge>
      </Section>
    </div>
  );
}
