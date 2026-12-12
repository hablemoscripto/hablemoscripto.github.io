import React, { useLayoutEffect, useEffect, useRef, useId, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  ariaLabel?: string;
  maxWidth?: string;
  showCloseButton?: boolean;
  immediate?: boolean;
  children: React.ReactNode;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.25, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
};

const reducedPanelVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/**
 * Returns all focusable elements within a container, respecting visibility
 * and disabled state.
 */
function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selectors = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ];
  return Array.from(container.querySelectorAll<HTMLElement>(selectors.join(', '))).filter(
    (el) => !el.closest('[hidden]') && el.offsetParent !== null
  );
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  ariaLabel,
  maxWidth = 'max-w-md',
  showCloseButton = true,
  immediate = false,
  children,
}: ModalProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const subtitleId = `${id}-subtitle`;
  const shouldReduceMotion = useReducedMotion();

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  // Search can be dismissed on the first keystroke, before the next frame.
  useLayoutEffect(() => {
    if (!isOpen || !panelRef.current) return;
    triggerRef.current = document.activeElement;
    const panel = panelRef.current;
    const target =
      panel.querySelector<HTMLElement>('[data-initial-focus]') ??
      getFocusableElements(panel)[0] ??
      panel;
    target.focus({ preventScroll: true });
    return () => {
      const trigger = triggerRef.current;
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
      triggerRef.current = null;
    };
  }, [isOpen]);

  // Scroll lock: prevent body from scrolling while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Account for scrollbar width to avoid layout shift.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isOpen]);

  // Keyboard handler: Escape to close + focus trap.
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = getFocusableElements(panelRef.current);
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose]
  );

  // Prevent backdrop click from propagating into children.
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only close if the click target is the backdrop itself, not a child.
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  if (immediate && !isOpen) return null;
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onKeyDown={handleKeyDown}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            variants={backdropVariants}
            initial={immediate ? false : 'hidden'}
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          />

          {/* Centering wrapper — click-outside target. Scrolls when the panel
              is taller than the viewport (e.g. signup form + mobile keyboard). */}
          <div
            className="relative z-10 flex items-center justify-center w-full h-full p-[min(4vw,16px)] overflow-y-auto overscroll-contain"
            onClick={handleBackdropClick}
          >
            {/* Panel */}
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              aria-label={!title ? ariaLabel : undefined}
              aria-describedby={subtitle ? subtitleId : undefined}
              tabIndex={-1}
              variants={shouldReduceMotion ? reducedPanelVariants : panelVariants}
              initial={immediate ? false : 'hidden'}
              animate="visible"
              exit="exit"
              className={`relative bg-navy-900 border border-navy-700 rounded-2xl shadow-2xl w-full ${maxWidth} min-w-0 sm:mx-4 my-auto max-h-[90dvh] overflow-y-auto overscroll-contain outline-none`}
            >
              {/* Close button */}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="absolute top-[8px] right-[8px] p-[10px] text-navy-400 hover:text-white transition-colors"
                  aria-label="Cerrar"
                >
                  <X size={24} aria-hidden="true" />
                </button>
              )}

              {/* Header */}
              {(title || subtitle) && (
                <div className="pl-[min(5vw,20px)] pr-[56px] pt-[18px] pb-0 [overflow-wrap:anywhere]">
                  {title && (
                    <h2 id={titleId} className="text-xl font-heading font-semibold text-white">
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p id={subtitleId} className="mt-1 text-sm text-navy-400">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}

              {/* Content */}
              <div className="p-[min(4vw,24px)] [overflow-wrap:anywhere]">{children}</div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default Modal;
