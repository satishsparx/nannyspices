import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export function Drawer({
  isOpen,
  onClose,
  title,
  subtitle,
  side = 'right',
  children,
  footer,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  side?: 'left' | 'right';
  children: ReactNode;
  footer?: ReactNode;
}) {
  const reducedMotion = useReducedMotionPreference();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  const xOffset = side === 'right' ? '100%' : '-100%';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-earth-950/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.aside
            initial={reducedMotion ? { opacity: 0 } : { x: xOffset }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: xOffset }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 flex h-full w-full max-w-md flex-col bg-cream-100 shadow-warm-lg ${
              side === 'right' ? 'ml-auto border-l border-earth-900/15' : 'mr-auto border-r border-earth-900/15'
            }`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-earth-900/10 bg-cream-200/80 px-5 py-4">
              <div>
                <h2 id="drawer-heading" className="font-display text-lg font-bold text-earth-900 sm:text-xl">
                  {title}
                </h2>
                {subtitle && <p className="text-xs text-earth-600">{subtitle}</p>}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-earth-900/15 bg-white text-earth-800 transition-colors hover:bg-chilli-50 hover:text-chilli-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer && (
              <div className="border-t border-earth-900/10 bg-white px-5 py-4">{footer}</div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
