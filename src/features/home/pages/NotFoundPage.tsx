import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';

export default function NotFoundPage() {
  useSeoMetadata({
    title: 'Page Not Found',
    description: 'The Nanny Spices page you requested could not be located.',
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <EmptyState
        icon={<Compass className="h-7 w-7" aria-hidden="true" />}
        title="404 — Pantry Shelf Not Found"
        description="The page you’re looking for may have moved or does not exist. Head back to explore our traditional Andhra spices, podis, pickles, and vadiyalu."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/">
              <Button variant="primary">Back to Homepage</Button>
            </Link>
            <Link to="/shop">
              <Button variant="outline">Shop All Products</Button>
            </Link>
          </div>
        }
      />
    </div>
  );
}
