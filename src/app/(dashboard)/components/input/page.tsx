'use client';

import React, { useState } from 'react';

import Input from '@components/reusable/Input';

const codeExamples = {
  basic: `import Input from '@components/reusable/Input';

<Input placeholder="Basic usage" />`,
  sizes: `<Input size="large" placeholder="Large" />
<Input size="middle" placeholder="Middle" />
<Input size="small" placeholder="Small" />`,
  variants: `<Input variant="outlined" placeholder="Outlined" />
<Input variant="filled" placeholder="Filled" />
<Input variant="borderless" placeholder="Borderless" />
<Input variant="underlined" placeholder="Underlined" />`,
  prefixSuffix: `<Input 
  prefix={<UserIcon />} 
  suffix={<InfoIcon />}
  placeholder="Enter username" 
/>`,
  allowClear: `<Input 
  allowClear 
  placeholder="Input with clear icon" 
/>`,
  password: `<Input.Password placeholder="Enter password" />

// With custom icon
<Input.Password 
  iconRender={(visible) => visible ? <EyeIcon /> : <EyeOffIcon />}
/>`,
  search: `<Input.Search placeholder="Search..." onSearch={handleSearch} />

// With enter button
<Input.Search 
  enterButton 
  placeholder="Search..." 
  onSearch={handleSearch} 
/>

// With loading
<Input.Search 
  enterButton="Search" 
  loading 
/>`,
  textarea: `<Input.TextArea rows={4} placeholder="Enter description" />

// With auto size
<Input.TextArea 
  autoSize={{ minRows: 2, maxRows: 6 }} 
  placeholder="Auto resize" 
/>`,
  otp: `<Input.OTP length={6} onChange={handleComplete} />

// With mask
<Input.OTP length={4} mask />`,
  showCount: `<Input showCount maxLength={20} placeholder="Max 20 chars" />

<Input.TextArea showCount maxLength={100} />`,
  status: `<Input status="error" placeholder="Error status" />
<Input status="warning" placeholder="Warning status" />`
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
    <div className="space-y-3">{children}</div>
  </div>
);

const UserIcon = () => (
  <svg viewBox="64 64 896 896" width="14" height="14" fill="currentColor">
    <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z" />
  </svg>
);

export default function InputDocPage() {
  const [searchValue, setSearchValue] = useState('');
  const [otpValue, setOtpValue] = useState('');

  return (
    <div className="container max-w-4xl py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Input</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">Through mouse or keyboard input content, it is the most basic form field wrapper.</p>
      </div>

      {/* When to Use */}
      <Section title="When To Use">
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>A user input in a form field is needed</li>
          <li>A search input is required</li>
        </ul>
      </Section>

      {/* Live Demos */}
      <Section title="Live Demo">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Basic" description="Basic input field">
            <Input placeholder="Basic usage" />
          </DemoCard>

          <DemoCard title="Sizes" description="Three sizes available">
            <Input size="large" placeholder="Large" />
            <Input size="middle" placeholder="Middle (default)" />
            <Input size="small" placeholder="Small" />
          </DemoCard>

          <DemoCard title="Variants" description="Different visual styles">
            <Input variant="outlined" placeholder="Outlined (default)" />
            <Input variant="filled" placeholder="Filled" />
            <Input variant="borderless" placeholder="Borderless" />
            <Input variant="underlined" placeholder="Underlined" />
          </DemoCard>

          <DemoCard title="Prefix & Suffix" description="Add icons or text">
            <Input prefix={<UserIcon />} placeholder="Enter username" />
            <Input suffix="RMB" placeholder="Enter amount" />
            <Input prefix="$" suffix=".00" placeholder="Enter price" />
          </DemoCard>

          <DemoCard title="Allow Clear" description="Clear input with one click">
            <Input allowClear placeholder="Input with clear icon" defaultValue="Clear me" />
          </DemoCard>

          <DemoCard title="Show Count" description="Display character count">
            <Input showCount maxLength={20} placeholder="Max 20 characters" />
          </DemoCard>

          <DemoCard title="Status" description="Validation status">
            <Input status="error" placeholder="Error status" />
            <Input status="warning" placeholder="Warning status" />
          </DemoCard>

          <DemoCard title="Disabled" description="Disabled state">
            <Input disabled placeholder="Disabled input" />
          </DemoCard>
        </div>
      </Section>

      {/* Input.Password */}
      <Section title="Input.Password">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Password Input" description="Toggle password visibility">
            <Input.Password placeholder="Enter password" />
          </DemoCard>
          <DemoCard title="Without Toggle" description="Hide visibility toggle">
            <Input.Password placeholder="Password" visibilityToggle={false} />
          </DemoCard>
        </div>
        <CodeBlock code={codeExamples.password} title="Password Example" />
      </Section>

      {/* Input.Search */}
      <Section title="Input.Search">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Search Box" description="Basic search input">
            <Input.Search placeholder="Search..." value={searchValue} onChange={e => setSearchValue(e.target.value)} onSearch={val => alert(`Searching: ${val}`)} />
          </DemoCard>
          <DemoCard title="With Enter Button" description="Search with button">
            <Input.Search enterButton placeholder="Search..." onSearch={val => alert(`Searching: ${val}`)} />
          </DemoCard>
          <DemoCard title="Loading State" description="Show loading spinner">
            <Input.Search enterButton loading placeholder="Loading..." />
          </DemoCard>
          <DemoCard title="Custom Button" description="Custom enter button text">
            <Input.Search enterButton="Search" placeholder="Search..." onSearch={val => alert(`Searching: ${val}`)} />
          </DemoCard>
        </div>
        <CodeBlock code={codeExamples.search} title="Search Example" />
      </Section>

      {/* Input.TextArea */}
      <Section title="Input.TextArea">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Basic TextArea" description="Multi-line text input">
            <Input.TextArea rows={4} placeholder="Enter description" />
          </DemoCard>
          <DemoCard title="Auto Size" description="Auto resize based on content">
            <Input.TextArea autoSize={{ minRows: 2, maxRows: 6 }} placeholder="Auto resize textarea" />
          </DemoCard>
          <DemoCard title="With Count" description="Show character count">
            <Input.TextArea showCount maxLength={100} placeholder="Max 100 characters" />
          </DemoCard>
          <DemoCard title="Allow Clear" description="Clear with one click">
            <Input.TextArea allowClear placeholder="Clearable textarea" defaultValue="Clear me" />
          </DemoCard>
        </div>
        <CodeBlock code={codeExamples.textarea} title="TextArea Example" />
      </Section>

      {/* Input.OTP */}
      <Section title="Input.OTP">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DemoCard title="Basic OTP" description="One-time password input">
            <Input.OTP length={6} onChange={val => setOtpValue(val)} />
            {otpValue && <p className="text-sm text-zinc-500">Value: {otpValue}</p>}
          </DemoCard>
          <DemoCard title="With Mask" description="Hide input characters">
            <Input.OTP length={4} mask />
          </DemoCard>
          <DemoCard title="Custom Mask" description="Custom mask character">
            <Input.OTP length={4} mask="*" />
          </DemoCard>
          <DemoCard title="Different Sizes" description="Size variants">
            <Input.OTP length={4} size="small" />
            <Input.OTP length={4} size="middle" />
            <Input.OTP length={4} size="large" />
          </DemoCard>
        </div>
        <CodeBlock code={codeExamples.otp} title="OTP Example" />
      </Section>

      {/* Code Examples */}
      <Section title="Code Examples">
        <div className="space-y-4">
          <CodeBlock code={codeExamples.basic} title="Basic Usage" />
          <CodeBlock code={codeExamples.sizes} title="Sizes" />
          <CodeBlock code={codeExamples.variants} title="Variants" />
          <CodeBlock code={codeExamples.prefixSuffix} title="Prefix & Suffix" />
          <CodeBlock code={codeExamples.allowClear} title="Allow Clear" />
          <CodeBlock code={codeExamples.showCount} title="Show Count" />
          <CodeBlock code={codeExamples.status} title="Status" />
        </div>
      </Section>

      {/* API Reference */}
      <Section title="API Reference">
        <div className="space-y-8">
          {/* Input Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Input Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">allowClear</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &#123; clearIcon &#125;</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Allow clear input with icon</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">prefix</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Prefix icon or text</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">suffix</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Suffix icon or text</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">showCount</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &#123; formatter &#125;</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Show character count</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">status</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;error&apos; | &apos;warning&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Validation status</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">size</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;large&apos; | &apos;middle&apos; | &apos;small&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;middle&apos;</td>
                    <td className="py-3 px-4">Input size</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">variant</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;outlined&apos; | &apos;filled&apos; | &apos;borderless&apos; | &apos;underlined&apos;</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;outlined&apos;</td>
                    <td className="py-3 px-4">Visual variant</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">onPressEnter</td>
                    <td className="py-3 px-4 font-mono text-xs">(e) =&gt; void</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Enter key callback</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">onClear</td>
                    <td className="py-3 px-4 font-mono text-xs">() =&gt; void</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Clear button callback</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* TextArea Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Input.TextArea Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">autoSize</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &#123; minRows, maxRows &#125;</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Auto resize height</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">rows</td>
                    <td className="py-3 px-4 font-mono text-xs">number</td>
                    <td className="py-3 px-4 font-mono text-xs">4</td>
                    <td className="py-3 px-4">Number of rows</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Search Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Input.Search Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">enterButton</td>
                    <td className="py-3 px-4 font-mono text-xs">ReactNode | boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Show enter button</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">loading</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Loading state</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">onSearch</td>
                    <td className="py-3 px-4 font-mono text-xs">(value, event, info) =&gt; void</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Search callback</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Password Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Input.Password Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">iconRender</td>
                    <td className="py-3 px-4 font-mono text-xs">(visible) =&gt; ReactNode</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Custom toggle icon</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">visibilityToggle</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | &#123; visible, onVisibleChange &#125;</td>
                    <td className="py-3 px-4 font-mono text-xs">true</td>
                    <td className="py-3 px-4">Toggle visibility control</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* OTP Props */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Input.OTP Props</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">length</td>
                    <td className="py-3 px-4 font-mono text-xs">number</td>
                    <td className="py-3 px-4 font-mono text-xs">6</td>
                    <td className="py-3 px-4">Number of input fields</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">mask</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean | string</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">Mask input characters</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">onChange</td>
                    <td className="py-3 px-4 font-mono text-xs">(value) =&gt; void</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Called when all fields filled</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">onInput</td>
                    <td className="py-3 px-4 font-mono text-xs">(values) =&gt; void</td>
                    <td className="py-3 px-4 font-mono text-xs">-</td>
                    <td className="py-3 px-4">Called on each input change</td>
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
