'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { AlertIcon, CheckCircleIcon, CloseIcon, ErrorIcon, InfoIcon } from '@components/reusable/Icons';
import cn from '@helpers/cn';

import type { NotificationItem as NotificationItemType, NotificationPosition, NotificationVariant } from './interface';

const STYLES: Record<NotificationVariant, { border: string; iconColor: string; icon: React.ReactNode }> = {
  success: {
    border: 'border-success-200 dark:border-success-700',
    iconColor: 'text-success-600 dark:text-success-400',
    icon: <CheckCircleIcon size={18} />
  },
  error: {
    border: 'border-error-200 dark:border-error-700',
    iconColor: 'text-error-500 dark:text-error-400',
    icon: <ErrorIcon size={18} />
  },
  warning: {
    border: 'border-warning-200 dark:border-warning-700',
    iconColor: 'text-warning-600 dark:text-warning-400',
    icon: <AlertIcon size={18} />
  },
  info: {
    border: 'border-blue-light-200 dark:border-blue-light-700',
    iconColor: 'text-primary',
    icon: <InfoIcon size={18} />
  }
};

interface Props {
  item: NotificationItemType;
  onClose: (id: string) => void;
}

// Determine the "entering" transform direction based on the item's position.
function getEnterTransform(position: NotificationPosition): string {
  if (position.endsWith('right')) return 'translate-x-4';
  if (position.endsWith('left')) return '-translate-x-4';
  if (position.startsWith('bottom')) return 'translate-y-4';
  return '-translate-y-4';
}

export const NotificationItem: React.FC<Props> = ({ item, onClose }) => {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const handleClose = useCallback(() => {
    setLeaving(true);
    setTimeout(() => {
      onClose(item.id);
      item.onClose?.();
    }, 200);
  }, [item, onClose]);

  useEffect(() => {
    if (item.persist || item.duration <= 0) return;
    const t = setTimeout(handleClose, item.duration);
    return () => clearTimeout(t);
  }, [item.duration, item.persist, handleClose]);

  const s = STYLES[item.variant];
  const enterFrom = getEnterTransform(item.position);

  return (
    <div
      className={cn(
        'notification-item flex w-80 items-start gap-3 rounded-lg border bg-white px-4 py-3 transition-all duration-200 dark:bg-gray-800',
        s.border,
        visible && !leaving ? 'translate-x-0 translate-y-0 opacity-100' : `${enterFrom} opacity-0`
      )}
    >
      <span className={cn('mt-0.5 shrink-0', s.iconColor)}>{s.icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.title}</p>
        {item.description && <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{item.description}</p>}
      </div>
      <button type="button" onClick={handleClose} className="shrink-0 cursor-pointer rounded p-0.5 text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200" aria-label="Close">
        <CloseIcon size={14} />
      </button>
    </div>
  );
};
