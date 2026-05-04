'use client';

import type { MessagePosition } from '@components/App/Message';
import type { NotificationPosition } from '@components/App/Notification';
import Button from '@components/reusable/Button';
import { useApp } from '@contexts/AppContext';

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap gap-3 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">{children}</div>
    </div>
  );
}

const MSG_POSITIONS: MessagePosition[] = ['top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left'];
const NOTI_POSITIONS: NotificationPosition[] = ['top', 'top-right', 'top-left', 'bottom', 'bottom-right', 'bottom-left'];

export default function AppHelpersExamplePage() {
  const { message, notification, loading, modal } = useApp();

  return (
    <div className="max-w-3xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">App Helpers</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">{'const { message, notification, loading, modal } = useApp()'}</p>

      {/* ── message ── */}
      <Section title="message — variants" subtitle="message.success(content, options?) — options: { duration, position, persist, onClose }">
        <Button color="primary" variant="solid" onClick={() => message.success('Saved successfully')}>
          Success
        </Button>
        <Button onClick={() => message.error('Failed to save')}>Error</Button>
        <Button onClick={() => message.warning('Session expiring')}>Warning</Button>
        <Button onClick={() => message.info('New update available')}>Info</Button>
        <Button
          onClick={() => {
            const id = message.loading('Uploading...', { duration: 0 });
            setTimeout(() => message.destroy(id), 3000);
          }}
        >
          Loading (manual close in 3s)
        </Button>
      </Section>

      <Section title="message — duration" subtitle="Pass `duration` (ms) per call. Use 0 to disable auto-close.">
        <Button onClick={() => message.info('Gone in 1s', { duration: 1000 })}>1s</Button>
        <Button onClick={() => message.info('Gone in 5s', { duration: 5000 })}>5s</Button>
        <Button onClick={() => message.info('Stays until destroyed', { duration: 0 })}>Duration 0 (no auto-close)</Button>
      </Section>

      <Section title="message — position" subtitle="Pass `position` per call. Each position stacks independently.">
        {MSG_POSITIONS.map(pos => (
          <Button key={pos} onClick={() => message.info(`Position: ${pos}`, { position: pos })}>
            {pos}
          </Button>
        ))}
      </Section>

      <Section title="message — persist" subtitle="`persist: true` keeps the message until destroyed. A close button is shown.">
        <Button color="primary" variant="solid" onClick={() => message.info("Won't auto-close — click × to dismiss", { persist: true })}>
          Show persistent
        </Button>
        <Button onClick={() => message.warning('Persistent warning at bottom-right', { persist: true, position: 'bottom-right' })}>Persist + bottom-right</Button>
        <Button onClick={() => message.destroy()}>Clear all</Button>
      </Section>

      <Section title="message — onClose callback" subtitle="Runs after the message is dismissed (auto or manual).">
        <Button
          onClick={() =>
            message.success('Watch the console when this closes', {
              duration: 1500,
              onClose: () => console.log('[message] closed')
            })
          }
        >
          Success with onClose
        </Button>
      </Section>

      {/* ── notification ── */}
      <Section title="notification — variants" subtitle="notification.success(title, options?) — options: { description, duration, position, persist, onClose }">
        <Button color="primary" variant="solid" onClick={() => notification.success('Upload Complete', { description: 'File has been saved to cloud' })}>
          Success
        </Button>
        <Button onClick={() => notification.error('Connection Lost', { description: 'Please check your network' })}>Error</Button>
        <Button onClick={() => notification.warning('Storage Almost Full', { description: '90% capacity reached' })}>Warning</Button>
        <Button onClick={() => notification.info('Maintenance Scheduled', { description: 'System will be down at 2AM' })}>Info</Button>
      </Section>

      <Section title="notification — duration">
        <Button onClick={() => notification.info('Quick', { duration: 1500 })}>1.5s</Button>
        <Button onClick={() => notification.info('Slow', { duration: 8000 })}>8s</Button>
        <Button onClick={() => notification.info('Stays until closed', { duration: 0 })}>Duration 0</Button>
      </Section>

      <Section title="notification — position">
        {NOTI_POSITIONS.map(pos => (
          <Button key={pos} onClick={() => notification.info(`Position: ${pos}`, { position: pos })}>
            {pos}
          </Button>
        ))}
      </Section>

      <Section title="notification — persist">
        <Button
          color="primary"
          variant="solid"
          onClick={() =>
            notification.info('Sticky notification', {
              description: 'Dismiss with the × button or destroy()',
              persist: true
            })
          }
        >
          Show persistent
        </Button>
        <Button onClick={() => notification.destroy()}>Clear all</Button>
      </Section>

      <Section title="notification — onClose callback">
        <Button
          onClick={() =>
            notification.success('Closing in 2s', {
              duration: 2000,
              onClose: () => console.log('[notification] closed')
            })
          }
        >
          Success with onClose
        </Button>
      </Section>

      {/* ── loading ── */}
      <Section title="loading — fullscreen overlay">
        <Button
          color="primary"
          variant="solid"
          onClick={() => {
            loading.show('Processing...');
            setTimeout(() => loading.hide(), 2000);
          }}
        >
          Show (2s)
        </Button>
        <Button
          onClick={() => {
            loading.show();
            setTimeout(() => loading.hide(), 1500);
          }}
        >
          No Text (1.5s)
        </Button>
      </Section>

      {/* ── modal ── */}
      <Section title="modal — confirm dialog">
        <Button
          color="primary"
          variant="solid"
          onClick={() =>
            modal.confirm({
              title: 'Confirm Action',
              content: 'Are you sure you want to proceed?',
              onOk: async () => {
                await new Promise(r => setTimeout(r, 1000));
                message.success('Confirmed!');
              }
            })
          }
        >
          Confirm
        </Button>
        <Button
          color="danger"
          variant="solid"
          onClick={() =>
            modal.confirm({
              title: 'Delete Item',
              content: 'This cannot be undone.',
              variant: 'danger',
              okText: 'Yes, Delete',
              cancelText: 'Keep it',
              onOk: async () => {
                await new Promise(r => setTimeout(r, 1500));
                message.success('Deleted');
              },
              onCancel: () => message.info('Cancelled')
            })
          }
        >
          Danger
        </Button>
        <Button
          onClick={() =>
            modal.info({
              title: 'Info',
              content: 'This is an informational dialog with no cancel button.',
              okText: 'Got it'
            })
          }
        >
          Info (no cancel)
        </Button>
      </Section>

      <Section title="Combined real-world flow">
        <Button
          color="primary"
          variant="solid"
          onClick={() =>
            modal.confirm({
              title: 'Submit Form',
              content: 'Submit this form to the server?',
              okText: 'Submit',
              onOk: async () => {
                loading.show('Submitting...');
                await new Promise(r => setTimeout(r, 2000));
                loading.hide();
                notification.success('Form submitted!', {
                  description: 'Your changes are saved',
                  position: 'top-right',
                  duration: 3000
                });
              }
            })
          }
        >
          Modal → Loading → Notification
        </Button>
      </Section>
    </div>
  );
}
