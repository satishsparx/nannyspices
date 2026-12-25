import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export function AnnouncementBar() {
  const messages = siteConfig.announcements;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (isPaused || messages.length <= 1 || reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, messages.length, reducedMotion]);

  if (messages.length === 0) return null;

  return (
    <div
      className="relative z-40 bg-earth-950 text-cream-200 border-b border-turmeric-400/20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Store announcements"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + messages.length) % messages.length)}
          aria-label="Previous announcement"
          className="cursor-pointer rounded-full p-1 text-cream-300/70 transition hover:text-turmeric-300"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.28 }}
              className="flex items-center gap-2 truncate text-center text-[11px] font-medium tracking-wide text-cream-200 sm:text-xs"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-turmeric-400" aria-hidden="true" />
              <span className="truncate">{messages[index]}</span>
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % messages.length)}
          aria-label="Next announcement"
          className="cursor-pointer rounded-full p-1 text-cream-300/70 transition hover:text-turmeric-300"
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
