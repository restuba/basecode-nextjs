import React from 'react';

export interface ModalProps {
  isOpen: boolean;
  children: React.ReactNode;
  onClose: () => void;
  width?: string;
  title?: string | React.ReactNode;
}
