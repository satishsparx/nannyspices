import { siteConfig } from '@/data/site-config';

export function AnnouncementBar() {
  const message = siteConfig.announcements[0];
  if (!message) return null;
  return (
    <div className="border-b border-turmeric-400/20 bg-earth-950 px-4 py-2 text-center text-sm font-medium text-cream-200">
      {message}
    </div>
  );
}
