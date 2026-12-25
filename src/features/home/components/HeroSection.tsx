import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotionPreference();

  const [videoAvailable, setVideoAvailable] = useState(true);
  const [isPlaying, setIsPlaying] = useState(() => !reducedMotion);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoAvailable) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay blocked
      });
    }
  }, [reducedMotion, videoAvailable]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const stagger = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      ref={containerRef}
      aria-label="Hero showcase"
      className="relative isolate flex min-h-[84dvh] items-center overflow-hidden bg-earth-950 text-cream-100"
    >
      {/* Background Video or Fallback Hero Image with Subtle Parallax */}
      <motion.div
        style={reducedMotion ? undefined : { y: backgroundY }}
        className="absolute inset-0 -z-20 scale-105"
      >
        {videoAvailable ? (
          <video
            ref={videoRef}
            src="/media/videos/hero-andhra-spices.webm"
            poster="/media/images/hero-andhra-spices.webp"
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoAvailable(false)}
            className="h-full w-full object-cover object-center"
            aria-label="Slow-motion culinary reel of Andhra red chillies, turmeric, curry leaves, and pickle jars"
          />
        ) : (
          <img
            src="/media/images/hero-andhra-spices.webp"
            alt="Hammered brass bowls of red chilli powder, golden turmeric, curry leaves, and glass jars of Andhra pickle on teakwood"
            className="h-full w-full object-cover object-center"
          />
        )}
      </motion.div>

      {/* Atmospheric Vignette Gradient */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-earth-950/90 via-earth-950/70 to-earth-950/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-earth-950/85 via-transparent to-earth-950/30"
        aria-hidden="true"
      />

      {/* Subtle Floating Spice Elements (Respecting Reduced Motion) */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 -z-5 overflow-hidden" aria-hidden="true">
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[10%] top-[18%] hidden h-20 w-20 rounded-full bg-chilli-500/20 blur-xl lg:block"
          />
          <motion.div
            animate={{ y: [0, 16, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[22%] bottom-[22%] hidden h-28 w-28 rounded-full bg-turmeric-400/20 blur-2xl lg:block"
          />
        </div>
      )}

      {/* Hero Foreground Content */}
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <motion.div {...stagger(0.05)} className="inline-flex items-center gap-2 rounded-full border border-turmeric-400/40 bg-earth-950/60 px-4 py-1.5 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-turmeric-400" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-turmeric-300">
              {siteConfig.heroLabel}
            </span>
          </motion.div>

          <motion.h1
            {...stagger(0.15)}
            className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {siteConfig.heroHeading}
          </motion.h1>

          <motion.p
            {...stagger(0.24)}
            lang="te"
            className="font-telugu mt-2.5 text-sm font-medium text-turmeric-300/90 sm:text-base"
          >
            సాంప్రదాయ ఆంధ్ర రుచులు · ప్రేమతో కూడిన వంటశాల
          </motion.p>

          <motion.p
            {...stagger(0.32)}
            className="mt-4 max-w-xl text-base leading-relaxed text-cream-200/90 sm:text-lg"
          >
            {siteConfig.heroSupportingText}
          </motion.p>

          <motion.div {...stagger(0.4)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link to="/shop">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Shop Our Collection
              </Button>
            </Link>
            <Link to="/our-story">
              <Button
                variant="outline"
                size="lg"
                className="!border-cream-200/45 !text-cream-100 hover:!border-turmeric-400 hover:!bg-turmeric-400 hover:!text-earth-950"
              >
                Explore Our Story
              </Button>
            </Link>
          </motion.div>

          {/* Heritage Highlights Strip */}
          <motion.div
            {...stagger(0.5)}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-cream-200/15 pt-6 text-xs text-cream-200/80 sm:text-sm"
          >
            <div>
              <p className="font-display text-lg font-bold text-turmeric-300 sm:text-xl">6</p>
              <p>Curated Telugu Categories</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-turmeric-300 sm:text-xl">38+</p>
              <p>Spices, Podis & Pickles</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-turmeric-300 sm:text-xl">INR</p>
              <p>Pack Sizes 100g – 1kg</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Accessible Video Control & Media Attribution Pill */}
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 sm:bottom-6 sm:right-6">
        <span className="hidden rounded-full bg-earth-950/75 px-3 py-1.5 text-[11px] font-medium text-cream-200/85 backdrop-blur-xs sm:inline-block">
          Illustrative culinary showcase
        </span>
        {videoAvailable && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background hero video' : 'Play background hero video'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-cream-200/25 bg-earth-950/75 text-cream-100 backdrop-blur-xs transition hover:border-turmeric-400 hover:bg-chilli-500"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
