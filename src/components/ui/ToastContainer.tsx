import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { dismissToast } from '@/store/uiSlice';

export function ToastContainer() {
  const toasts = useAppSelector((s) => s.ui.toasts);
  const liveAnnouncement = useAppSelector((s) => s.ui.liveAnnouncement);
  const cartAnnouncement = useAppSelector((s) => s.cart.lastUpdatedMessage);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (toasts.length === 0) return;
    const latest = toasts[toasts.length - 1];
    const timer = window.setTimeout(() => {
      dispatch(dismissToast(latest.id));
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [toasts, dispatch]);

  return (
    <>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {cartAnnouncement || liveAnnouncement}
      </div>

      <div
        className="pointer-events-none fixed bottom-20 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 lg:bottom-6 lg:right-6"
        aria-label="Notifications"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon =
              toast.variant === 'success'
                ? CheckCircle2
                : toast.variant === 'warning' || toast.variant === 'error'
                  ? AlertCircle
                  : Info;
            const iconColor =
              toast.variant === 'success'
                ? 'text-curry-500'
                : toast.variant === 'error'
                  ? 'text-chilli-500'
                  : toast.variant === 'warning'
                    ? 'text-turmeric-600'
                    : 'text-earth-700';

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-earth-900/15 bg-white p-3.5 shadow-warm-md"
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-earth-900">{toast.title}</p>
                  {toast.description && (
                    <p className="mt-0.5 text-xs text-earth-600">{toast.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(dismissToast(toast.id))}
                  aria-label="Dismiss notification"
                  className="cursor-pointer rounded-full p-1 text-earth-500 hover:bg-cream-200 hover:text-earth-900"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
