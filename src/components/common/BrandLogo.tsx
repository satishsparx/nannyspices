import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/site-config';

export function BrandLogo({
  darkSurface = false,
  compact = false,
}: {
  darkSurface?: boolean;
  compact?: boolean;
}) {
  const artwork = compact
    ? `/brand/nanny-spices-symbol${darkSurface ? '-reversed' : ''}.svg`
    : `/brand/nanny-spices-horizontal${darkSurface ? '-reversed' : ''}.svg`;

  return (
    <Link
      to="/"
      className="inline-flex shrink-0 items-center rounded-lg"
      aria-label={`${siteConfig.brandName} — Return to homepage`}
    >
      <img
        src={artwork}
        alt=""
        width={compact ? 256 : 672}
        height={256}
        className={compact ? 'h-10 w-10' : darkSurface ? 'h-auto w-52' : 'h-auto w-36 sm:w-44 lg:w-48'}
      />
    </Link>
  );
}
