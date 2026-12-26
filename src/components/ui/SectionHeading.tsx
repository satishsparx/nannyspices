import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function SectionHeading({
  eyebrow,
  title,
  teluguSubtitle,
  description,
  align = 'left',
  actionLabel,
  actionTo,
  darkSurface = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  teluguSubtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  actionLabel?: string;
  actionTo?: string;
  darkSurface?: boolean;
  children?: ReactNode;
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <div className={`mb-2.5 flex items-center gap-2 ${isCentered ? 'justify-center' : ''}`}>
            <span
              className={`h-px w-6 ${darkSurface ? 'bg-turmeric-400' : 'bg-chilli-500'}`}
              aria-hidden="true"
            />
            <span
              className={`text-sm font-semibold uppercase tracking-[0.1em] ${
                darkSurface ? 'text-turmeric-300' : 'text-chilli-500'
              }`}
            >
              {eyebrow}
            </span>
          </div>
        )}
        <h2
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] ${
            darkSurface ? 'text-cream-100' : 'text-earth-900'
          }`}
        >
          {title}
        </h2>
        {teluguSubtitle && (
          <p
            lang="te"
            className={`font-telugu mt-1 text-sm font-medium ${
              darkSurface ? 'text-turmeric-300/85' : 'text-earth-500'
            }`}
          >
            {teluguSubtitle}
          </p>
        )}
        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              darkSurface ? 'text-cream-200/80' : 'text-earth-600'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {(actionLabel && actionTo) || children ? (
        <div className="shrink-0">
          {children}
          {actionLabel && actionTo && (
            <Link
              to={actionTo}
              className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                darkSurface
                  ? 'border-turmeric-400/40 text-cream-100 hover:bg-turmeric-400 hover:text-earth-950'
                  : 'border-earth-900/20 text-earth-900 hover:border-chilli-500 hover:bg-chilli-500 hover:text-white'
              }`}
            >
              <span>{actionLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      ) : null}
    </div>
  );
}
