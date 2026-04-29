import type { ReactNode } from 'react';

export type ModalMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | false;
export type ModalScroll = 'paper' | 'body';
export type ModalTransitionDuration = number | { enter?: number; exit?: number };

export interface ModalProps {
  /** Whether modal is open */
  open?: boolean;
  /** Legacy alias — use `open` */
  isOpen?: boolean;
  /** Close handler */
  onClose?: () => void;
  /** Max width preset */
  maxWidth?: ModalMaxWidth;
  /** Full width (stretches to maxWidth) */
  fullWidth?: boolean;
  /** Full screen mode */
  fullScreen?: boolean;
  /** Scroll behavior — "paper" (modal scrolls) or "body" (backdrop scrolls) */
  scroll?: ModalScroll;
  /** Disable closing on backdrop click */
  disableBackdropClick?: boolean;
  /** Disable closing on Escape key */
  disableEscapeKeyDown?: boolean;
  /** Transition duration in ms */
  transitionDuration?: ModalTransitionDuration;
  /** Additional className for the paper (modal container) */
  className?: string;
  /** Keep mounted when closed (for animations) */
  keepMounted?: boolean;
  /** Legacy width (string, overrides maxWidth when set) */
  width?: string;
  /** Legacy title — renders a built-in header. Prefer Modal.Header */
  title?: string | ReactNode;
  /** Aria labelledby */
  'aria-labelledby'?: string;
  /** Aria describedby */
  'aria-describedby'?: string;
  children?: ReactNode;
}

export interface ModalHeaderProps {
  children?: ReactNode;
  className?: string;
  /** Show close button */
  showClose?: boolean;
  /** Divider below header */
  divider?: boolean;
}

export interface ModalContentProps {
  children?: ReactNode;
  className?: string;
  /** Divider above and below content */
  dividers?: boolean;
}

export interface ModalActionProps {
  children?: ReactNode;
  className?: string;
  /** Divider above actions */
  divider?: boolean;
}
