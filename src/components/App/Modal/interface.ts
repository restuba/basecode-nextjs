import type { ReactNode } from 'react';

export interface ConfirmModalConfig {
  title: ReactNode;
  content?: ReactNode;
  okText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
}

export interface ModalApi {
  confirm: (config: ConfirmModalConfig) => void;
  info: (config: Omit<ConfirmModalConfig, 'cancelText' | 'onCancel'>) => void;
  destroy: () => void;
}
