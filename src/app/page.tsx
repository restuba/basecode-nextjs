'use client';

import { useState } from 'react';

import Collapse from '@components/reusable/Collapse';
import CollapseV2 from '@components/reusable/CollapseV2';

const list = [
  {
    key: '1',
    header: 'This is collapse panel',
    body: 'This is collapse content',
    items: [
      {
        key: '1-A',
        header: 'This is collapse panel',
        body: 'This is collapse content'
      },
      {
        key: '1-B',
        header: 'This is collapse panel',
        body: 'This is collapse content'
      }
    ]
  },
  {
    key: '2',
    header: 'This is collapse panel',
    body: 'This is collapse content'
  },
  {
    key: '3',
    header: 'This is collapse panel',
    body: 'This is collapse content'
  },
  {
    key: '4',
    header: 'This is collapse panel',
    body: 'This is collapse content'
  }
];

const Panel = ({ title }: { title: string }) => {
  return (
    <div className="flex flex-row items-center gap-x-4">
      <div>Extra</div>
      <div>{title}</div>
    </div>
  );
};

export default function Home() {
  const [activeKeys, setActiveKeys] = useState<string[]>([]);

  const onClickPanel = (id: string) => {
    if (activeKeys.includes(id)) {
      return setActiveKeys(prev => {
        const filtered = prev.filter(item => item !== id);
        return filtered;
      });
    }
    return setActiveKeys([...activeKeys, id]);
  };

  return (
    <main className="flex min-h-screen flex-col p-24">
      <div className="grid w-full">
        <h1>Collapse V1</h1>
        {list.map(item => {
          return (
            <Collapse key={item.key} panelKey={item.key} header={item.header}>
              <div className="border-b border-slate-200 px-4 py-3">{item.body}</div>
              <div className="flex flex-col">
                {item.items?.map(subItem => {
                  return (
                    <Collapse key={subItem.key} panelKey={subItem.key} header={<Panel title={subItem.header} />}>
                      <div className="border-b border-slate-200 px-4 py-3">{subItem.body}</div>
                    </Collapse>
                  );
                })}
              </div>
            </Collapse>
          );
        })}
      </div>
      <div className="grid w-full">
        <h1>Collapse V2</h1>
        {list.map(item => {
          return (
            <CollapseV2
              key={item.key}
              panelKey={item.key}
              header={item.header}
              isActive={activeKeys.includes(item.key)}
              onClickPanel={() => {
                onClickPanel(item.key);
              }}
            >
              <div className="border-b border-slate-200 px-4 py-3">{item.body}</div>
              <div className="flex flex-col">
                {item.items?.map(subItem => {
                  return (
                    <CollapseV2
                      key={subItem.key}
                      panelKey={subItem.key}
                      header={<Panel title={subItem.header} />}
                      isActive={activeKeys.includes(subItem.key)}
                      onClickPanel={() => {
                        onClickPanel(subItem.key);
                      }}
                    >
                      <div className="border-b border-slate-200 px-4 py-3">{subItem.body}</div>
                    </CollapseV2>
                  );
                })}
              </div>
            </CollapseV2>
          );
        })}
      </div>
    </main>
  );
}
