'use client';

import type { TabPanelProps } from './interface';

function TabPanel({ children, className = '' }: TabPanelProps) {
  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  );
}

TabPanel.displayName = 'TabPanel';

export default TabPanel;
