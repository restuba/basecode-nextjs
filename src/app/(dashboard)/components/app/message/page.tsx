'use client';

import type { MessagePosition } from '@components/App/Message';
import { useApp } from '@contexts/AppContext';

const codeExamples = {
  basic: `import { useApp } from '@contexts/AppContext';

const MyComponent = () => {
  const { message } = useApp();

  return (
    <button onClick={() => message.success('Success!')}>
      Show Message
    </button>
  );
};`,
  types: `// Success
message.success('Operation completed!');

// Error
message.error('Something went wrong!');

// Info
message.info('Here is some information');

// Warning
message.warning('Please be careful!');

// Loading
message.loading('Loading data...');`,
  duration: `// Default duration (3000ms)
message.success('Quick message');

// Custom duration (5 seconds)
message.success('This stays longer', 5000);

// With callback on close
message.success('With callback', 3000, () => {
  console.log('Message closed!');
});`,
  config: `// Change position
message.config({ position: 'top-right' });

// Change duration globally
message.config({ duration: 5000 });

// Limit max messages
message.config({ maxCount: 3 });

// Enable persist mode (won't auto-close)
message.config({ persist: true });

// Combine multiple options
message.config({
  position: 'bottom-right',
  duration: 4000,
  maxCount: 5,
  persist: false
});`,
  destroy: `// Clear all messages
message.destroy();

// Clear specific message by id
const id = message.success('Hello');
message.destroy(id);`,
  provider: `// src/app/layout.tsx
import { AppProvider } from '@contexts/AppContext';

export default function RootLayout({ children }) {
  return (
    <AppProvider
      message={{
        duration: 3000,
        maxCount: 5,
        position: 'top',
        persist: false
      }}
    >
      {children}
    </AppProvider>
  );
}`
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

export default function MessageDocPage() {
  const { message } = useApp();
  const positions: MessagePosition[] = ['top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left'];

  return (
    <div className="container max-w-4xl py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Message</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">Display global messages as feedback in response to user operations.</p>
      </div>

      {/* When to Use */}
      <Section title="When To Use">
        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>To provide feedback such as success, warning, error after an operation</li>
          <li>To display a system message that does not interrupt user workflow</li>
          <li>To show loading state during async operations</li>
        </ul>
      </Section>

      {/* Live Demo */}
      <Section title="Live Demo">
        <div className="p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 space-y-6">
          {/* Message Types */}
          <div>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Message Types</h3>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => message.success('This is a success message')} className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">
                Success
              </button>
              <button onClick={() => message.error('This is an error message')} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
                Error
              </button>
              <button onClick={() => message.info('This is an info message')} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
                Info
              </button>
              <button onClick={() => message.warning('This is a warning message')} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors">
                Warning
              </button>
              <button onClick={() => message.loading('Loading...', 5000)} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors">
                Loading
              </button>
            </div>
          </div>

          {/* Position */}
          <div>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Position</h3>
            <div className="flex flex-wrap gap-2">
              {positions.map(pos => (
                <button
                  key={pos}
                  onClick={() => {
                    message.config({ position: pos });
                    message.info(`Position: ${pos}`);
                  }}
                  className="px-3 py-1.5 text-sm bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-md hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Persist Mode */}
          <div>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Persist Mode</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  message.config({ persist: true });
                  message.info('This message will not auto-close. Click X to dismiss.');
                }}
                className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition-colors"
              >
                Enable Persist
              </button>
              <button
                onClick={() => {
                  message.config({ persist: false });
                  message.info('Persist mode disabled');
                }}
                className="px-4 py-2 bg-zinc-500 text-white rounded-md hover:bg-zinc-600 transition-colors"
              >
                Disable Persist
              </button>
              <button onClick={() => message.destroy()} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
                Clear All
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Basic Usage */}
      <Section title="Basic Usage">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Use the <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">useApp</code> hook to access the message API.
        </p>
        <CodeBlock code={codeExamples.basic} title="Basic Example" />
      </Section>

      {/* Message Types */}
      <Section title="Message Types">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Five types of messages are available: success, error, info, warning, and loading.</p>
        <CodeBlock code={codeExamples.types} title="Different Types" />
      </Section>

      {/* Duration & Callback */}
      <Section title="Duration & Callback">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Customize how long the message stays and execute a callback when it closes.</p>
        <CodeBlock code={codeExamples.duration} title="Duration & Callback" />
      </Section>

      {/* Configuration */}
      <Section title="Configuration">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Use <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">message.config()</code> to change global settings at runtime.
        </p>
        <CodeBlock code={codeExamples.config} title="Runtime Configuration" />
      </Section>

      {/* Destroy Messages */}
      <Section title="Destroy Messages">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Programmatically remove messages.</p>
        <CodeBlock code={codeExamples.destroy} title="Destroy" />
      </Section>

      {/* Provider Setup */}
      <Section title="Provider Setup">
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          Wrap your app with <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-sm">AppProvider</code> and optionally set default configuration.
        </p>
        <CodeBlock code={codeExamples.provider} title="AppProvider Setup" />
      </Section>

      {/* API Reference */}
      <Section title="API Reference">
        {/* Methods */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">Methods</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Method</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Description</th>
                    <th className="text-left py-3 px-4 font-medium text-zinc-700 dark:text-zinc-300">Signature</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-600 dark:text-zinc-400">
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.success</td>
                    <td className="py-3 px-4">Display success message</td>
                    <td className="py-3 px-4 font-mono text-xs">(content, duration?, onClose?) =&gt; void</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.error</td>
                    <td className="py-3 px-4">Display error message</td>
                    <td className="py-3 px-4 font-mono text-xs">(content, duration?, onClose?) =&gt; void</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.info</td>
                    <td className="py-3 px-4">Display info message</td>
                    <td className="py-3 px-4 font-mono text-xs">(content, duration?, onClose?) =&gt; void</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.warning</td>
                    <td className="py-3 px-4">Display warning message</td>
                    <td className="py-3 px-4 font-mono text-xs">(content, duration?, onClose?) =&gt; void</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.loading</td>
                    <td className="py-3 px-4">Display loading message</td>
                    <td className="py-3 px-4 font-mono text-xs">(content, duration?, onClose?) =&gt; void</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">message.config</td>
                    <td className="py-3 px-4">Update global configuration</td>
                    <td className="py-3 px-4 font-mono text-xs">(options: MessageConfig) =&gt; void</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">message.destroy</td>
                    <td className="py-3 px-4">Remove message(s)</td>
                    <td className="py-3 px-4 font-mono text-xs">(id?: string) =&gt; void</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* MessageConfig */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">MessageConfig</h3>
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
                    <td className="py-3 px-4 font-mono text-xs">duration</td>
                    <td className="py-3 px-4 font-mono text-xs">number</td>
                    <td className="py-3 px-4 font-mono text-xs">3000</td>
                    <td className="py-3 px-4">Time in ms before auto-close</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">maxCount</td>
                    <td className="py-3 px-4 font-mono text-xs">number</td>
                    <td className="py-3 px-4 font-mono text-xs">5</td>
                    <td className="py-3 px-4">Max messages displayed at once</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-3 px-4 font-mono text-xs">position</td>
                    <td className="py-3 px-4 font-mono text-xs">MessagePosition</td>
                    <td className="py-3 px-4 font-mono text-xs">&apos;top&apos;</td>
                    <td className="py-3 px-4">Position of message container</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">persist</td>
                    <td className="py-3 px-4 font-mono text-xs">boolean</td>
                    <td className="py-3 px-4 font-mono text-xs">false</td>
                    <td className="py-3 px-4">If true, messages won&apos;t auto-close</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* MessagePosition */}
          <div>
            <h3 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">MessagePosition</h3>
            <div className="flex flex-wrap gap-2">
              {positions.map(pos => (
                <code key={pos} className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-sm text-zinc-700 dark:text-zinc-300">
                  &apos;{pos}&apos;
                </code>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
