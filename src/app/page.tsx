'use client';

import Accordion from '@components/reusable/Accordion';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col p-24">
      <div className="mt-10 grid w-full">
        <h1>Accordion</h1>
        <Accordion accordion>
          <Accordion.Panel header="This is panel 1" panelKey="1">
            This is content 1
          </Accordion.Panel>
          <Accordion.Panel header="This is panel 2" panelKey="2">
            <div className="border-b border-slate-200 bg-slate-50 p-4">This is content 1</div>
          </Accordion.Panel>
        </Accordion>
      </div>
    </main>
  );
}
