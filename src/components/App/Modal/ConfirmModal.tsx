'use client';

import React, { useState } from 'react';

import { createPortal } from 'react-dom';

import Button from '@components/reusable/Button';

import type { ConfirmModalConfig } from './interface';

interface Props {
  modal: ConfirmModalConfig | null;
  onClose: () => void;
}

export const ConfirmModal: React.FC<Props> = ({ modal, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (modal) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
    } else {
      setVisible(false);
    }
  }, [modal]);

  if (!mounted || !modal) return null;

  const onOk = async () => {
    setLoading(true);
    try {
      await modal.onOk?.();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const onCancel = () => {
    modal.onCancel?.();
    onClose();
  };

  const isDanger = modal.variant === 'danger';

  return createPortal(
    <div className="fixed inset-0 z-9999 flex items-center justify-center">
      <div className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`} onClick={onCancel} aria-hidden="true" />
      <div
        className={`relative w-full max-w-sm rounded-xl border border-gray-200 bg-white p-5 shadow-2xl transition-all duration-200 dark:border-gray-700 dark:bg-gray-900 ${visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'}`}
      >
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{modal.title}</h3>
        {modal.content && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{modal.content}</p>}
        <div className="mt-5 flex justify-end gap-2">
          {(modal.cancelText !== undefined || modal.onCancel) && <Button onClick={onCancel}>{modal.cancelText ?? 'Cancel'}</Button>}
          <Button btnType="primary" color={isDanger ? 'danger' : 'primary'} loading={loading} onClick={onOk}>
            {modal.okText ?? 'OK'}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};
