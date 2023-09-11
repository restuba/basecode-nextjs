import Collapse from '@components/reusable/Collapse';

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

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="grid w-full">
        {list.map(item => {
          return (
            <Collapse key={item.key} panelKey={item.key} header={item.header}>
              <div className="border-b border-slate-200 px-4 py-3">{item.body}</div>
              <div className="flex flex-col p-4">
                {item.items?.map(subItem => {
                  return (
                    <Collapse key={subItem.key} panelKey={subItem.key} header={subItem.header}>
                      <div className="border-b border-slate-200 px-4 py-3">{subItem.body}</div>
                    </Collapse>
                  );
                })}
              </div>
            </Collapse>
          );
        })}
      </div>
    </main>
  );
}
