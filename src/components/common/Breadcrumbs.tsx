import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  darkSurface = false,
}: {
  items: BreadcrumbItem[];
  darkSurface?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          darkSurface ? 'text-cream-300/80' : 'text-earth-600'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              darkSurface ? 'hover:text-turmeric-300' : 'hover:text-chilli-500'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-55" aria-hidden="true" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    darkSurface ? 'hover:text-turmeric-300' : 'hover:text-chilli-500'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-semibold ${
                    darkSurface ? 'text-cream-100' : 'text-earth-900'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
