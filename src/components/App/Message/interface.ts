export type MessageType = 'success' | 'error' | 'info' | 'warning' | 'loading';

export type MessagePosition = 'top' | 'top-right' | 'top-left' | 'bottom' | 'bottom-right' | 'bottom-left';

export interface MessageConfig {
  duration?: number;
  maxCount?: number;
  position?: MessagePosition;
  persist?: boolean;
}

export interface MessageInstance {
  id: string;
  type: MessageType;
  content: React.ReactNode;
  duration: number;
  persist: boolean;
  onClose?: () => void;
}

export interface MessageApi {
  success: (content: React.ReactNode, duration?: number, onClose?: () => void) => void;
  error: (content: React.ReactNode, duration?: number, onClose?: () => void) => void;
  info: (content: React.ReactNode, duration?: number, onClose?: () => void) => void;
  warning: (content: React.ReactNode, duration?: number, onClose?: () => void) => void;
  loading: (content: React.ReactNode, duration?: number, onClose?: () => void) => void;
  config: (options: MessageConfig) => void;
  destroy: (id?: string) => void;
}
