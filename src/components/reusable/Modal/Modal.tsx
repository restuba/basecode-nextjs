'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

import { createPortal } from 'react-dom';

import { CloseIcon } from '@components/reusable/Icons';
import cn from '@helpers/cn';

import type { ModalActionProps, ModalContentProps, ModalHeaderProps, ModalMaxWidth, ModalProps, ModalScroll } from './interface';

// ─── Context ───

const ModalContext = createContext<{ onClose?: () => void; scroll: ModalScroll }>({ scroll: 'paper' });

// ─── Max width map ───

const maxWidthMap: Record<Exclude<ModalMaxWidth, false | undefined>, string> = {
  xs: 'max-w-[444px]',
  sm: 'max-w-[600px]',
  md: 'max-w-[900px]',
  lg: 'max-w-[1200px]',
  xl: 'max-w-[1536px]',
  full: 'max-w-full'
};

// ─── Modal (Root) ───

function Modal({
  open,
  isOpen,
  onClose,
  maxWidth = 'sm',
  fullWidth = false,
  fullScreen = false,
  scroll = 'paper',
  disableBackdropClick = false,
  disableEscapeKeyDown = false,
  transitionDuration = 300,
  className = '',
  keepMounted = false,
  width,
  title,
  children,
  ...ariaProps
}: ModalProps) {
  // Accept both `open` and legacy `isOpen`
  const isOpenResolved = open ?? isOpen ?? false;

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const enterDuration = typeof transitionDuration === 'number' ? transitionDuration : (transitionDuration.enter ?? 300);
  const exitDuration = typeof transitionDuration === 'number' ? transitionDuration : (transitionDuration.exit ?? 250);

  useEffect(() => {
    if (isOpenResolved) {
      setMounted(true);
      // Two RAFs so the initial "closed" state is painted before the "open" animation
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
    } else {
      setVisible(false);
      const t = setTimeout(() => setMounted(false), exitDuration);
      return () => clearTimeout(t);
    }
  }, [isOpenResolved, exitDuration]);

  // Escape key
  useEffect(() => {
    if (!isOpenResolved || disableEscapeKeyDown) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpenResolved, disableEscapeKeyDown, onClose]);

  // Lock body scroll when mounted
  useEffect(() => {
    if (!mounted) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [mounted]);

  const handleBackdropClick = useCallback(() => {
    if (!disableBackdropClick) onClose?.();
  }, [disableBackdropClick, onClose]);

  if (!mounted && !keepMounted) return null;

  const widthClass = maxWidth ? (maxWidthMap[maxWidth as Exclude<ModalMaxWidth, false | undefined>] ?? '') : '';

  const paperClasses = cn(
    'relative flex flex-col bg-white shadow-2xl dark:bg-gray-900',
    fullScreen ? 'h-full w-full rounded-none' : ['rounded-xl', widthClass, fullWidth && 'w-full'],
    scroll === 'paper' && !fullScreen && 'max-h-[calc(100vh-64px)]',
    className
  );

  const content = (
    <ModalContext.Provider value={{ onClose, scroll }}>
      <div
        className={cn('fixed inset-0 z-9999 transition-opacity', scroll === 'body' ? 'overflow-y-auto' : 'flex items-center justify-center', visible ? 'opacity-100' : 'pointer-events-none opacity-0')}
        style={{ transitionDuration: `${enterDuration}ms` }}
        role="presentation"
      >
        {/* Backdrop */}
        <div className={cn('fixed inset-0 bg-black/50 transition-opacity', visible ? 'opacity-100' : 'opacity-0')} style={{ transitionDuration: `${enterDuration}ms` }} onClick={handleBackdropClick} />

        {/* Paper */}
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={ariaProps['aria-labelledby']}
          aria-describedby={ariaProps['aria-describedby']}
          className={cn(
            paperClasses,
            'z-10 transition-all border bg-white dark:bg-gray-900',
            scroll === 'body' ? 'relative mx-auto my-8' : 'mx-4',
            visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
          )}
          style={{ transitionDuration: `${enterDuration}ms`, maxWidth: width ?? undefined }}
          onClick={e => e.stopPropagation()}
        >
          {/* Legacy: render title as header automatically if provided and no explicit header */}
          {title && !React.Children.toArray(children).some(c => React.isValidElement(c) && (c.type as { displayName?: string }).displayName === 'ModalHeader') && <Header showClose>{title}</Header>}
          {children}
        </div>
      </div>
    </ModalContext.Provider>
  );

  return createPortal(content, document.body);
}

// ─── Modal.Header ───

function Header({ children, className = '', showClose = false, divider = false }: ModalHeaderProps) {
  const { onClose } = useContext(ModalContext);

  return (
    <div className={cn('flex shrink-0 items-center justify-between px-6 pt-5 pb-2', divider && 'border-b border-gray-100 dark:border-gray-700 pb-4', className)}>
      <div className="flex-1 text-lg font-semibold text-gray-800 dark:text-gray-100">{children}</div>
      {showClose && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
          aria-label="Close modal"
        >
          <CloseIcon size={18} />
        </button>
      )}
    </div>
  );
}

Header.displayName = 'ModalHeader';

// ─── Modal.Content ───

function Content({ children, className = '', dividers = false }: ModalContentProps) {
  const { scroll } = useContext(ModalContext);

  return (
    <div className={cn('flex-1 px-6 py-4 text-sm text-gray-600 dark:text-gray-300', scroll === 'paper' && 'overflow-y-auto', dividers && 'border-y border-gray-100 dark:border-gray-700', className)}>
      {children}
    </div>
  );
}

Content.displayName = 'ModalContent';

// ─── Modal.Action ───

function Action({ children, className = '', divider = false }: ModalActionProps) {
  return <div className={cn('flex shrink-0 items-center justify-end gap-2 px-6 pt-2 pb-5', divider && 'border-t border-gray-100 dark:border-gray-700 pt-4', className)}>{children}</div>;
}

Action.displayName = 'ModalAction';

// ─── Compound export ───

type ModalType = typeof Modal & {
  Header: typeof Header;
  Content: typeof Content;
  Action: typeof Action;
};

const ModalWithCompound = Modal as ModalType;
ModalWithCompound.Header = Header;
ModalWithCompound.Content = Content;
ModalWithCompound.Action = Action;

export default ModalWithCompound;
