import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          aria-label="Scroll back to top"
          className="fixed bottom-20 left-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-turmeric-400/40 bg-earth-900 text-cream-100 shadow-warm-md transition-colors hover:bg-chilli-500 lg:bottom-6 lg:left-6"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
