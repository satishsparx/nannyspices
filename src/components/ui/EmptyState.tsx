import type { ReactNode } from 'react';

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-earth-900/20 bg-cream-100/80 px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-chilli-500/10 text-chilli-500">
        {icon}
      </div>
      <h3 className="font-display text-xl font-bold text-earth-900 sm:text-2xl">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-earth-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
