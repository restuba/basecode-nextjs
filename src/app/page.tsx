'use client';

import Collapse from '@components/reusable/Collapse';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col p-24">
      <div className="mt-10 grid w-full">
        <h1>Accordion</h1>
        <Collapse defaultActiveKey={['1', '2', '3']}>
          <Collapse.Panel header="This is panel 1" panelKey="1">
            <div className="border-b border-slate-200 bg-slate-50 p-4">This is content 1</div>
          </Collapse.Panel>
          <Collapse.Panel header="This is panel 2" panelKey="2">
            <div className="border-b border-slate-200 bg-slate-50 p-4">This is content 2</div>
          </Collapse.Panel>
          <Collapse.Panel header="This is panel 3" panelKey="3">
            <div className="border-b border-slate-200 bg-slate-50 p-4">This is content 3</div>
          </Collapse.Panel>
        </Collapse>
      </div>
    </main>
  );
}
