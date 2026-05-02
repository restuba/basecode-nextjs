import type { ReactNode } from 'react';

export type MessageType = 'success' | 'error' | 'info' | 'warning' | 'loading';

export type MessagePosition = 'top' | 'top-right' | 'top-left' | 'bottom' | 'bottom-right' | 'bottom-left';

export interface MessageOptions {
  /** Auto-close duration in ms (ignored when `persist: true`). Default 3000. */
  duration?: number;
  /** Where the message appears on screen. Default 'top'. */
  position?: MessagePosition;
  /** If true, the message stays open until dismissed manually or via destroy(). */
  persist?: boolean;
  /** Called when the message closes. */
  onClose?: () => void;
}

export interface MessageInstance {
  id: string;
  type: MessageType;
  content: ReactNode;
  duration: number;
  position: MessagePosition;
  persist: boolean;
  onClose?: () => void;
}

export interface MessageApi {
  success: (content: ReactNode, options?: MessageOptions) => string;
  error: (content: ReactNode, options?: MessageOptions) => string;
  info: (content: ReactNode, options?: MessageOptions) => string;
  warning: (content: ReactNode, options?: MessageOptions) => string;
  loading: (content: ReactNode, options?: MessageOptions) => string;
  destroy: (id?: string) => void;
}
