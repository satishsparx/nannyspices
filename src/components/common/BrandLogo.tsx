import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/site-config';

export function BrandLogo({
  darkSurface = false,
  compact = false,
}: {
  darkSurface?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 focus-visible:rounded-xl"
      aria-label={`${siteConfig.brandName} — Return to homepage`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          darkSurface
            ? 'border-turmeric-400/35 bg-chilli-500 text-cream-100'
            : 'border-turmeric-400/50 bg-chilli-500 text-cream-100 shadow-warm-xs'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M9 23C9 29.2 13.8 34 20 34C26.2 34 31 29.2 31 23H9Z"
            fill="#FFF5E5"
          />
          <path d="M7.5 23H32.5" stroke="#E5A329" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M15.5 20C15.2 14.2 18.6 10 23.8 7.5C24.2 12 22 16.5 18.2 20"
            fill="#E5A329"
          />
          <path
            d="M23.8 7.5C25.5 6.4 27 5.3 28.2 4.5"
            stroke="#31543B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="13.5" r="1.6" fill="#FFF5E5" />
        </svg>
      </span>
      <div className="flex flex-col">
        <span
          className={`font-display text-lg font-bold tracking-tight sm:text-xl ${
            darkSurface ? 'text-cream-100' : 'text-earth-900'
          }`}
        >
          {siteConfig.brandName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
              darkSurface ? 'text-turmeric-300/90' : 'text-chilli-600'
            }`}
          >
            Traditional Taste · Timeless Love
          </span>
        )}
      </div>
    </Link>
  );
}
