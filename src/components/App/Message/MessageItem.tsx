'use client';

import React, { useEffect, useState } from 'react';

import cn from '@helpers/cn';

import { MessageType } from './interface';

interface MessageItemProps {
  id: string;
  type: MessageType;
  content: React.ReactNode;
  duration: number;
  persist: boolean;
  onClose: () => void;
}

const icons: Record<MessageType, React.ReactNode> = {
  success: (
    <svg viewBox="64 64 896 896" width="1em" height="1em" fill="currentColor">
      <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z" />
    </svg>
  ),
  error: (
    <svg viewBox="64 64 896 896" width="1em" height="1em" fill="currentColor">
      <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm165.4 618.2l-66-.3L512 563.4l-99.3 118.4-66.1.3c-4.4 0-8-3.5-8-8 0-1.9.7-3.7 1.9-5.2l130.1-155L340.5 359a8.32 8.32 0 01-1.9-5.2c0-4.4 3.6-8 8-8l66.1.3L512 464.6l99.3-118.4 66-.3c4.4 0 8 3.5 8 8 0 1.9-.7 3.7-1.9 5.2L553.5 514l130 155c1.2 1.5 1.9 3.3 1.9 5.2 0 4.4-3.6 8-8 8z" />
    </svg>
  ),
  info: (
    <svg viewBox="64 64 896 896" width="1em" height="1em" fill="currentColor">
      <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" />
    </svg>
  ),
  warning: (
    <svg viewBox="64 64 896 896" width="1em" height="1em" fill="currentColor">
      <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm-32 232c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V296zm32 440a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" />
    </svg>
  ),
  loading: (
    <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor" className="animate-spin">
      <path d="M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z" />
    </svg>
  )
};

// Reference-style semantic borders + tinted background (preserved)
const typeTheme: Record<MessageType, { icon: string; border: string; bg: string }> = {
  success: {
    icon: 'text-success-600 dark:text-success-400',
    border: 'border-success-200 dark:border-success-700',
    bg: 'bg-success-50 dark:bg-success-500/10'
  },
  error: {
    icon: 'text-error-500 dark:text-error-400',
    border: 'border-error-200 dark:border-error-700',
    bg: 'bg-error-50 dark:bg-error-500/10'
  },
  info: {
    icon: 'text-primary',
    border: 'border-blue-light-200 dark:border-blue-light-700',
    bg: 'bg-blue-light-50 dark:bg-blue-light-500/10'
  },
  warning: {
    icon: 'text-warning-600 dark:text-warning-400',
    border: 'border-warning-200 dark:border-warning-700',
    bg: 'bg-warning-50 dark:bg-warning-500/10'
  },
  loading: { icon: 'text-primary', border: 'border-gray-200 dark:border-gray-700', bg: 'bg-white dark:bg-gray-800' }
};

export const MessageItem: React.FC<MessageItemProps> = ({ type, content, duration, persist, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));

    if (!persist && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, persist]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const theme = typeTheme[type];

  return (
    <div
      className={cn(
        'message-item flex items-center gap-2 px-4 py-2.5 rounded-lg border',
        theme.border,
        theme.bg,
        'transition-all duration-200 ease-out',
        isVisible && !isLeaving ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      )}
    >
      <span className={cn('flex-shrink-0', theme.icon)}>{icons[type]}</span>
      <span className="text-sm text-gray-800 dark:text-gray-100">{content}</span>
      {persist && (
        <button onClick={handleClose} className="ml-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors" aria-label="Close">
          <svg viewBox="64 64 896 896" width="12" height="12" fill="currentColor">
            <path d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L512 442.2 295.9 191.7c-3-3.6-7.5-5.7-12.3-5.7H203.8c-6.8 0-10.5 7.9-6.1 13.1L460.2 512 197.7 824.9A7.95 7.95 0 00203.8 838h79.8c4.7 0 9.2-2.1 12.3-5.7L512 581.8l216.1 250.5c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z" />
          </svg>
        </button>
      )}
    </div>
  );
};
