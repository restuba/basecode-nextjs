'use client';

import React from 'react';

import { createPortal } from 'react-dom';

import cn from '@helpers/cn';

import type { NotificationItem as NotificationItemType, NotificationPosition } from './interface';
import { NotificationItem } from './NotificationItem';

interface Props {
  items: NotificationItemType[];
  onClose: (id: string) => void;
}

const positionClasses: Record<NotificationPosition, string> = {
  top: 'top-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
  'top-left': 'top-4 left-4 items-start',
  bottom: 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start'
};

export const NotificationContainer: React.FC<Props> = ({ items, onClose }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted || items.length === 0) return null;

  const buckets = new Map<NotificationPosition, NotificationItemType[]>();
  for (const item of items) {
    const list = buckets.get(item.position) ?? [];
    list.push(item);
    buckets.set(item.position, list);
  }

  return createPortal(
    <>
      {Array.from(buckets.entries()).map(([position, bucketItems]) => {
        const isBottom = position.startsWith('bottom');
        return (
          <div key={position} className={cn('fixed z-9999 flex flex-col gap-2 pointer-events-none', positionClasses[position])}>
            {(isBottom ? [...bucketItems].reverse() : bucketItems).map(item => (
              <div key={item.id} className="pointer-events-auto">
                <NotificationItem item={item} onClose={onClose} />
              </div>
            ))}
          </div>
        );
      })}
    </>,
    document.body
  );
};
