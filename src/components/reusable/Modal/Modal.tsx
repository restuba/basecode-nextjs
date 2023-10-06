import { useEffect, useRef } from 'react';

import { createPortal } from 'react-dom';
import { CSSTransition } from 'react-transition-group';

import Close from '@public/assets/icons/general/close-outline-ic.svg';

import { ModalProps } from './interface';

const Modal = ({ width, onClose, isOpen, children, title }: ModalProps) => {
  const ref = useRef<Element | null>(null);

  useEffect(() => {
    ref.current = document.querySelector<HTMLElement>('#modal-container');
  }, []);

  return ref.current
    ? createPortal(
        <CSSTransition in={isOpen} timeout={500} unmountOnExit mountOnEnter classNames="modal">
          {/* modal container */}
          <div aria-modal="true">
            {/* modal wrapper include modal mask */}
            <div
              aria-hidden
              className="modal-wrapper fixed inset-0 z-[110] overflow-auto bg-black/50 px-8"
              onClick={e => {
                e.preventDefault();
                onClose();
              }}
            >
              {/* modal content */}
              <div
                aria-hidden
                className="modal-content relative top-[100px] mx-auto grid pb-8"
                onClick={e => e.stopPropagation()}
                style={{ maxWidth: width }}
              >
                <div className="flex flex-col bg-white shadow-sm">
                  {/* modal header */}
                  <div className="dark-5 flex w-full items-center justify-between border-b border-slate-100 px-5 py-6">
                    <h1 className="text-base font-semibold text-stone-800">{title}</h1>
                    <button onClick={() => onClose()} className="btn p-1">
                      <Close width={16} height={16} className="text-stone-400 hover:text-red-500" />
                    </button>
                  </div>
                  {/* modal body */}
                  <div className="px-5 py-6">{children}</div>
                </div>
              </div>
            </div>
          </div>
        </CSSTransition>,
        ref.current
      )
    : null;
};

// Modal.defaultProps = {
//   width: '512px'
// };

export default Modal;
