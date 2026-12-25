import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export function VideoPlayer({
  src,
  poster,
  alt,
  className = '',
  showBadge = true,
  badgeText = 'Illustrative Culinary Reel',
  autoPlay = true,
}: {
  src?: string;
  poster: string;
  alt: string;
  className?: string;
  showBadge?: boolean;
  badgeText?: string;
  autoPlay?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(() => autoPlay && !reducedMotion);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src || hasError) return;

    if (reducedMotion || !autoPlay) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay blocked; pause event keeps UI synced
      });
    }
  }, [src, autoPlay, reducedMotion, hasError]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Playback blocked
      });
    } else {
      video.pause();
    }
  };

  if (!src || hasError) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={poster}
          alt={alt}
          className="h-full w-full object-cover"
          loading="eager"
        />
        {showBadge && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-earth-950/75 px-3 py-1 text-[11px] font-medium text-cream-100 backdrop-blur-xs">
            Illustrative Visual
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={autoPlay && !reducedMotion}
        preload="metadata"
        aria-label={alt}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
      {showBadge && (
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-earth-950/75 px-3 py-1 text-[11px] font-medium text-cream-100 backdrop-blur-xs">
          {badgeText}
        </span>
      )}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background culinary reel' : 'Play background culinary reel'}
        className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-earth-950/75 text-cream-100 backdrop-blur-xs transition hover:bg-chilli-500"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
