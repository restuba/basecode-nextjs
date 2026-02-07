'use client';

import React from 'react';

import { createPortal } from 'react-dom';

import { MessageInstance, MessagePosition } from './interface';
import { MessageItem } from './MessageItem';

interface MessageContainerProps {
  messages: MessageInstance[];
  position: MessagePosition;
  onClose: (id: string) => void;
}

const positionClasses: Record<MessagePosition, string> = {
  top: 'top-6 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-6 right-6 items-end',
  'top-left': 'top-6 left-6 items-start',
  bottom: 'bottom-6 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-6 right-6 items-end',
  'bottom-left': 'bottom-6 left-6 items-start'
};

export const MessageContainer: React.FC<MessageContainerProps> = ({ messages, position, onClose }) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || messages.length === 0) return null;

  const isBottom = position.startsWith('bottom');

  return createPortal(
    <div className={`fixed z-[9999] flex flex-col gap-2 pointer-events-none ${positionClasses[position]}`}>
      {(isBottom ? [...messages].reverse() : messages).map(msg => (
        <div key={msg.id} className="pointer-events-auto">
          <MessageItem
            id={msg.id}
            type={msg.type}
            content={msg.content}
            duration={msg.duration}
            persist={msg.persist}
            onClose={() => {
              onClose(msg.id);
              msg.onClose?.();
            }}
          />
        </div>
      ))}
    </div>,
    document.body
  );
};
