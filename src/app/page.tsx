'use client';

import { useState } from 'react';

import Collapse from '@components/reusable/Collapse';
import { Modal } from '@components/reusable/Modal';

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  return (
    <main className="flex min-h-[200vh] flex-col p-24">
      <div className="mt-10 grid w-full">
        <h1>Accordion</h1>
        <Collapse accordion defaultActiveKey={['1', '2']}>
          <Collapse.Panel header="This is panel 1" className="border-b">
            <div className="flex items-center justify-between border-b bg-slate-50 p-4">
              <div>This is content 1</div>
              <button onClick={toggleModal}>Detail</button>
            </div>
          </Collapse.Panel>
          <Collapse.Panel header="This is panel 2" className="border-b">
            <div className="border-b bg-slate-50 p-4">This is content 2</div>
          </Collapse.Panel>
          <Collapse.Panel header="This is panel 3" className="border-b">
            <div className="border-b bg-slate-50 p-4">This is content 3</div>
          </Collapse.Panel>
        </Collapse>
      </div>
      <Modal isOpen={showModal} onClose={toggleModal} title="Basic Modal">
        <div>Body</div>
        <button onClick={() => setShowModal2(true)}>Footer</button>
      </Modal>
      <Modal title="Basic Modal" isOpen={showModal2} onClose={() => setShowModal2(false)} width="200px">
        <div>Header</div>
        <div>Body</div>
        <button>Footer</button>
      </Modal>
    </main>
  );
}
