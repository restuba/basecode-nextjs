'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { LoadingOverlay, type LoadingApi } from '@components/App/Loading';
import { MessageContainer, type MessageApi, type MessageInstance, type MessageOptions, type MessagePosition, type MessageType } from '@components/App/Message';
import { ConfirmModal, type ConfirmModalConfig, type ModalApi } from '@components/App/Modal';
import { NotificationContainer, type NotificationApi, type NotificationItemType, type NotificationOptions, type NotificationPosition, type NotificationVariant } from '@components/App/Notification';

export interface AppContextValue {
  message: MessageApi;
  modal: ModalApi;
  notification: NotificationApi;
  loading: LoadingApi;
}

const AppContext = createContext<AppContextValue | null>(null);

// ── Defaults ──
const DEFAULT_MSG_DURATION = 3000;
const DEFAULT_MSG_MAX_COUNT = 5;
const DEFAULT_MSG_POSITION: MessagePosition = 'top';

const DEFAULT_NOTI_DURATION = 4500;
const DEFAULT_NOTI_MAX_COUNT = 3;
const DEFAULT_NOTI_POSITION: NotificationPosition = 'top-right';

interface AppProviderProps {
  children: React.ReactNode;
  /** Optional defaults for message — overridden per-call by MessageOptions. */
  message?: Pick<MessageOptions, 'duration' | 'position' | 'persist'> & { maxCount?: number };
  /** Optional defaults for notification — overridden per-call by NotificationOptions. */
  notification?: Pick<NotificationOptions, 'duration' | 'position' | 'persist'> & { maxCount?: number };
}

let idCounter = 0;
const uid = (prefix = 'app') => `${prefix}-${++idCounter}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const AppProvider: React.FC<AppProviderProps> = ({ children, message: messageDefaults, notification: notificationDefaults }) => {
  // ── State ──
  const [messages, setMessages] = useState<MessageInstance[]>([]);
  const [notifications, setNotifications] = useState<NotificationItemType[]>([]);
  const [modalState, setModalState] = useState<ConfirmModalConfig | null>(null);
  const [loadingVisible, setLoadingVisible] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);

  // ── Message handlers ──
  const addMessage = useCallback(
    (type: MessageType, content: React.ReactNode, options?: MessageOptions) => {
      const id = uid('msg');
      const maxCount = messageDefaults?.maxCount ?? DEFAULT_MSG_MAX_COUNT;

      const newMessage: MessageInstance = {
        id,
        type,
        content,
        duration: options?.duration ?? messageDefaults?.duration ?? DEFAULT_MSG_DURATION,
        position: options?.position ?? messageDefaults?.position ?? DEFAULT_MSG_POSITION,
        persist: options?.persist ?? messageDefaults?.persist ?? false,
        onClose: options?.onClose
      };

      setMessages(prev => {
        const updated = [...prev, newMessage];
        if (updated.length > maxCount) return updated.slice(-maxCount);
        return updated;
      });

      return id;
    },
    [messageDefaults]
  );

  const removeMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  const destroyAllMessages = useCallback(() => setMessages([]), []);

  const messageApi: MessageApi = useMemo(
    () => ({
      success: (content, options) => addMessage('success', content, options),
      error: (content, options) => addMessage('error', content, options),
      info: (content, options) => addMessage('info', content, options),
      warning: (content, options) => addMessage('warning', content, options),
      loading: (content, options) => addMessage('loading', content, options),
      destroy: id => {
        if (id) removeMessage(id);
        else destroyAllMessages();
      }
    }),
    [addMessage, removeMessage, destroyAllMessages]
  );

  // ── Notification handlers ──
  const addNotification = useCallback(
    (variant: NotificationVariant, title: React.ReactNode, options?: NotificationOptions) => {
      const id = uid('noti');
      const maxCount = notificationDefaults?.maxCount ?? DEFAULT_NOTI_MAX_COUNT;

      const newItem: NotificationItemType = {
        id,
        title,
        description: options?.description,
        variant,
        duration: options?.duration ?? notificationDefaults?.duration ?? DEFAULT_NOTI_DURATION,
        position: options?.position ?? notificationDefaults?.position ?? DEFAULT_NOTI_POSITION,
        persist: options?.persist ?? notificationDefaults?.persist ?? false,
        onClose: options?.onClose
      };

      setNotifications(prev => {
        const updated = [...prev, newItem];
        if (updated.length > maxCount) return updated.slice(-maxCount);
        return updated;
      });

      return id;
    },
    [notificationDefaults]
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const destroyAllNotifications = useCallback(() => setNotifications([]), []);

  const notificationApi: NotificationApi = useMemo(
    () => ({
      success: (title, options) => addNotification('success', title, options),
      error: (title, options) => addNotification('error', title, options),
      warning: (title, options) => addNotification('warning', title, options),
      info: (title, options) => addNotification('info', title, options),
      destroy: id => {
        if (id) removeNotification(id);
        else destroyAllNotifications();
      }
    }),
    [addNotification, removeNotification, destroyAllNotifications]
  );

  // ── Modal handlers ──
  const closeModal = useCallback(() => setModalState(null), []);

  const modalApi: ModalApi = useMemo(
    () => ({
      confirm: config => setModalState(config),
      info: config => setModalState({ ...config, cancelText: undefined, onCancel: undefined }),
      destroy: closeModal
    }),
    [closeModal]
  );

  // ── Loading handlers ──
  const loadingApi: LoadingApi = useMemo(
    () => ({
      show: (msg?: string) => {
        setLoadingVisible(true);
        setLoadingMessage(msg ?? null);
      },
      hide: () => {
        setLoadingVisible(false);
        setLoadingMessage(null);
      }
    }),
    []
  );

  const contextValue: AppContextValue = useMemo(
    () => ({
      message: messageApi,
      modal: modalApi,
      notification: notificationApi,
      loading: loadingApi
    }),
    [messageApi, modalApi, notificationApi, loadingApi]
  );

  return (
    <AppContext.Provider value={contextValue}>
      {children}
      <MessageContainer messages={messages} onClose={removeMessage} />
      <NotificationContainer items={notifications} onClose={removeNotification} />
      <ConfirmModal modal={modalState} onClose={closeModal} />
      <LoadingOverlay visible={loadingVisible} message={loadingMessage} />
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
