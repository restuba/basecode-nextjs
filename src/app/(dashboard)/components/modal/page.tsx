'use client';

import { useState } from 'react';

import Button from '@components/reusable/Button';
import Modal from '@components/reusable/Modal';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</h2>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

export default function ModalExamplePage() {
  const [basic, setBasic] = useState(false);
  const [withDividers, setWithDividers] = useState(false);
  const [scrollPaper, setScrollPaper] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [maxWidthMd, setMaxWidthMd] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const longContent = Array.from(
    { length: 20 },
    (_, i) => `Paragraph ${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
  );

  return (
    <div className="max-w-3xl">
      <h1 className="mb-1 text-xl font-bold text-gray-900 dark:text-gray-100">Modal</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Compound modal with Header, Content, and Action. Supports dark mode.</p>

      <Section title="Basic">
        <Button onClick={() => setBasic(true)}>Open Basic Modal</Button>
        <Modal open={basic} onClose={() => setBasic(false)}>
          <Modal.Header showClose>Basic Modal</Modal.Header>
          <Modal.Content>
            <p>This is a basic modal with a header, content, and action buttons.</p>
          </Modal.Content>
          <Modal.Action>
            <Button onClick={() => setBasic(false)}>Cancel</Button>
            <Button btnType="primary" onClick={() => setBasic(false)}>
              OK
            </Button>
          </Modal.Action>
        </Modal>
      </Section>

      <Section title="With Dividers">
        <Button onClick={() => setWithDividers(true)}>Open With Dividers</Button>
        <Modal open={withDividers} onClose={() => setWithDividers(false)} maxWidth="md" fullWidth>
          <Modal.Header showClose divider>
            Edit Record
          </Modal.Header>
          <Modal.Content dividers>
            <p>Content with dividers above and below. Useful for forms and structured content.</p>
          </Modal.Content>
          <Modal.Action divider>
            <Button onClick={() => setWithDividers(false)}>Cancel</Button>
            <Button btnType="primary" onClick={() => setWithDividers(false)}>
              Save Changes
            </Button>
          </Modal.Action>
        </Modal>
      </Section>

      <Section title="Scroll: Paper (default)">
        <Button onClick={() => setScrollPaper(true)}>Open Scroll Paper</Button>
        <Modal open={scrollPaper} onClose={() => setScrollPaper(false)} scroll="paper">
          <Modal.Header showClose divider>
            Scrollable Content (Paper)
          </Modal.Header>
          <Modal.Content>
            {longContent.map((text, i) => (
              <p key={i} className="mb-3">
                {text}
              </p>
            ))}
          </Modal.Content>
          <Modal.Action divider>
            <Button onClick={() => setScrollPaper(false)}>Close</Button>
          </Modal.Action>
        </Modal>
      </Section>

      <Section title="Full Screen">
        <Button onClick={() => setFullScreen(true)}>Open Full Screen</Button>
        <Modal open={fullScreen} onClose={() => setFullScreen(false)} fullScreen>
          <Modal.Header showClose divider>
            Full Screen Modal
          </Modal.Header>
          <Modal.Content>
            <p>This modal takes up the entire screen.</p>
          </Modal.Content>
          <Modal.Action divider>
            <Button onClick={() => setFullScreen(false)}>Cancel</Button>
            <Button btnType="primary" onClick={() => setFullScreen(false)}>
              Save
            </Button>
          </Modal.Action>
        </Modal>
      </Section>

      <Section title="Max Width">
        <Button onClick={() => setMaxWidthMd(true)}>md (900px)</Button>
        <Modal open={maxWidthMd} onClose={() => setMaxWidthMd(false)} maxWidth="md" fullWidth>
          <Modal.Header showClose>Medium</Modal.Header>
          <Modal.Content>
            <p>maxWidth=&quot;md&quot; — 900px max width.</p>
          </Modal.Content>
          <Modal.Action>
            <Button onClick={() => setMaxWidthMd(false)}>Close</Button>
          </Modal.Action>
        </Modal>
      </Section>

      <Section title="Danger Confirm">
        <Button color="danger" variant="outlined" onClick={() => setConfirm(true)}>
          Delete Item
        </Button>
        <Modal open={confirm} onClose={() => setConfirm(false)} maxWidth="xs" fullWidth>
          <Modal.Header>Confirm Delete</Modal.Header>
          <Modal.Content>
            <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          </Modal.Content>
          <Modal.Action>
            <Button onClick={() => setConfirm(false)}>Cancel</Button>
            <Button btnType="primary" color="danger" onClick={() => setConfirm(false)}>
              Delete
            </Button>
          </Modal.Action>
        </Modal>
      </Section>
    </div>
  );
}
