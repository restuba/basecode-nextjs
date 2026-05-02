import type { ReactNode } from 'react';

export type NotificationVariant = 'success' | 'error' | 'warning' | 'info';

export type NotificationPosition = 'top' | 'top-right' | 'top-left' | 'bottom' | 'bottom-right' | 'bottom-left';

export interface NotificationOptions {
  /** Rich description rendered below the title. */
  description?: ReactNode;
  /** Auto-close duration in ms (ignored when `persist: true`). Default 4500. */
  duration?: number;
  /** Where the notification appears on screen. Default 'top-right'. */
  position?: NotificationPosition;
  /** If true, the notification stays until dismissed manually or via destroy(). */
  persist?: boolean;
  /** Called when the notification closes. */
  onClose?: () => void;
}

export interface NotificationItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  variant: NotificationVariant;
  duration: number;
  position: NotificationPosition;
  persist: boolean;
  onClose?: () => void;
}

export interface NotificationApi {
  success: (title: ReactNode, options?: NotificationOptions) => string;
  error: (title: ReactNode, options?: NotificationOptions) => string;
  warning: (title: ReactNode, options?: NotificationOptions) => string;
  info: (title: ReactNode, options?: NotificationOptions) => string;
  destroy: (id?: string) => void;
}
