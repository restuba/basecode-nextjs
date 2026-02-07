'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

import { MessageApi, MessageConfig, MessageInstance, MessagePosition, MessageType, MessageContainer } from '@components/App/Message';

export interface AppContextValue {
  message: MessageApi;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_DURATION = 3000;
const DEFAULT_MAX_COUNT = 5;
const DEFAULT_POSITION: MessagePosition = 'top';

interface AppProviderProps {
  children: React.ReactNode;
  message?: MessageConfig;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children, message: initialConfig }) => {
  const [messages, setMessages] = useState<MessageInstance[]>([]);
  const [config, setConfig] = useState<MessageConfig>({
    duration: initialConfig?.duration ?? DEFAULT_DURATION,
    maxCount: initialConfig?.maxCount ?? DEFAULT_MAX_COUNT,
    position: initialConfig?.position ?? DEFAULT_POSITION,
    persist: initialConfig?.persist ?? false
  });

  const generateId = () => `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const addMessage = useCallback(
    (type: MessageType, content: React.ReactNode, duration?: number, onClose?: () => void) => {
      const id = generateId();

      setMessages(prev => {
        const newMessage: MessageInstance = {
          id,
          type,
          content,
          duration: duration ?? config.duration ?? DEFAULT_DURATION,
          persist: config.persist ?? false,
          onClose
        };

        const maxCount = config.maxCount ?? DEFAULT_MAX_COUNT;
        const updated = [...prev, newMessage];
        if (updated.length > maxCount) {
          return updated.slice(-maxCount);
        }
        return updated;
      });

      return id;
    },
    [config]
  );

  const removeMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  const destroyAll = useCallback(() => {
    setMessages([]);
  }, []);

  const messageApi: MessageApi = useMemo(
    () => ({
      success: (content, duration, onClose) => addMessage('success', content, duration, onClose),
      error: (content, duration, onClose) => addMessage('error', content, duration, onClose),
      info: (content, duration, onClose) => addMessage('info', content, duration, onClose),
      warning: (content, duration, onClose) => addMessage('warning', content, duration, onClose),
      loading: (content, duration, onClose) => addMessage('loading', content, duration, onClose),
      config: options => {
        setConfig(prev => ({ ...prev, ...options }));
      },
      destroy: id => {
        if (id) {
          removeMessage(id);
        } else {
          destroyAll();
        }
      }
    }),
    [addMessage, removeMessage, destroyAll]
  );

  const contextValue: AppContextValue = useMemo(
    () => ({
      message: messageApi
    }),
    [messageApi]
  );

  return (
    <AppContext.Provider value={contextValue}>
      {children}
      <MessageContainer messages={messages} position={config.position ?? DEFAULT_POSITION} onClose={removeMessage} />
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const App = {
  useApp,
  Provider: AppProvider
};
