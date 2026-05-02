'use client';

import React from 'react';

import { createPortal } from 'react-dom';

interface Props {
  visible: boolean;
  message?: string | null;
}

export const LoadingOverlay: React.FC<Props> = ({ visible, message }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted || !visible) return null;

  return createPortal(
    <div className="loading-overlay fixed inset-0 z-9999 flex items-center justify-center bg-black/30">
      <div className="flex flex-col items-center gap-3">
        <div className="border-primary h-8 w-8 animate-spin rounded-full border-[3px] border-t-transparent" />
        {message && <p className="text-sm text-white/90">{message}</p>}
      </div>
    </div>,
    document.body
  );
};
