'use client';

import { useState } from 'react';

import Button from '@components/reusable/Button';
import { HomeIcon, ProfileIcon, SettingsIcon } from '@components/reusable/Icons';
import Tabs, { TabPanel } from '@components/reusable/Tabs';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="mb-4 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">{children}</div>
    </div>
  );
}

export default function TabsExamplePage() {
  const [basic, setBasic] = useState('1');
  const [icons, setIcons] = useState('home');
  const [full, setFull] = useState('1');
  const [scrollable, setScrollable] = useState('tab1');

  return (
    <div className="max-w-4xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Tabs</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">MUI-style Tabs with items prop and TabPanel children.</p>

      <Section title="Basic">
        <Tabs
          value={basic}
          onChange={setBasic}
          items={[
            { value: '1', label: 'Tab One' },
            { value: '2', label: 'Tab Two' },
            { value: '3', label: 'Tab Three' }
          ]}
        >
          <TabPanel value="1">
            <div className="py-4 text-gray-800 dark:text-gray-200">Content of Tab One</div>
          </TabPanel>
          <TabPanel value="2">
            <div className="py-4 text-gray-800 dark:text-gray-200">Content of Tab Two</div>
          </TabPanel>
          <TabPanel value="3">
            <div className="py-4 text-gray-800 dark:text-gray-200">Content of Tab Three</div>
          </TabPanel>
        </Tabs>
      </Section>

      <Section title="With Icons">
        <Tabs
          value={icons}
          onChange={setIcons}
          items={[
            { value: 'home', label: 'Home', icon: <HomeIcon /> },
            { value: 'profile', label: 'Profile', icon: <ProfileIcon /> },
            { value: 'settings', label: 'Settings', icon: <SettingsIcon /> }
          ]}
        >
          <TabPanel value="home">
            <div className="py-4 text-gray-800 dark:text-gray-200">Home content</div>
          </TabPanel>
          <TabPanel value="profile">
            <div className="py-4 text-gray-800 dark:text-gray-200">Profile content</div>
          </TabPanel>
          <TabPanel value="settings">
            <div className="py-4 text-gray-800 dark:text-gray-200">Settings content</div>
          </TabPanel>
        </Tabs>
      </Section>

      <Section title="Full Width">
        <Tabs
          value={full}
          onChange={setFull}
          variant="fullWidth"
          items={[
            { value: '1', label: 'Full One' },
            { value: '2', label: 'Full Two' },
            { value: '3', label: 'Full Three' }
          ]}
        >
          <TabPanel value="1">
            <div className="py-4 text-gray-800 dark:text-gray-200">Full width content 1</div>
          </TabPanel>
          <TabPanel value="2">
            <div className="py-4 text-gray-800 dark:text-gray-200">Full width content 2</div>
          </TabPanel>
          <TabPanel value="3">
            <div className="py-4 text-gray-800 dark:text-gray-200">Full width content 3</div>
          </TabPanel>
        </Tabs>
      </Section>

      <Section title="Scrollable">
        <Tabs value={scrollable} onChange={setScrollable} variant="scrollable" allowScrollButtonsMobile items={Array.from({ length: 10 }, (_, i) => ({ value: `tab${i + 1}`, label: `Tab ${i + 1}` }))}>
          {Array.from({ length: 10 }, (_, i) => (
            <TabPanel key={`tab${i + 1}`} value={`tab${i + 1}`}>
              <div className="py-4 text-gray-800 dark:text-gray-200">Content of Tab {i + 1}</div>
            </TabPanel>
          ))}
        </Tabs>
      </Section>

      <Section title="Programmatic Control">
        <Tabs
          value={basic}
          onChange={setBasic}
          items={[
            { value: '1', label: 'Profile' },
            { value: '2', label: 'Settings' },
            { value: '3', label: 'Billing' }
          ]}
        >
          <TabPanel value="1">
            <div className="py-4 text-gray-800 dark:text-gray-200">Profile content</div>
          </TabPanel>
          <TabPanel value="2">
            <div className="py-4 text-gray-800 dark:text-gray-200">Settings content</div>
          </TabPanel>
          <TabPanel value="3">
            <div className="py-4 text-gray-800 dark:text-gray-200">Billing content</div>
          </TabPanel>
        </Tabs>
        <div className="mt-3 flex gap-2">
          <Button size="small" onClick={() => setBasic('1')}>
            Go to Profile
          </Button>
          <Button size="small" onClick={() => setBasic('3')}>
            Go to Billing
          </Button>
        </div>
      </Section>
    </div>
  );
}
