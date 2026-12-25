import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';

export default function OurStoryPage() {
  useSeoMetadata({
    title: 'Our Story',
    description:
      'Discover the culinary inspiration behind Nanny Spices — celebrating traditional Andhra spices, podis, pickles, vadiyalu, and coastal flavours.',
    canonicalPath: '/our-story',
    image: '/media/images/telugu-kitchen-story.webp',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Our Story' }]} />

      {/* Editorial Hero */}
      <div className="overflow-hidden rounded-3xl border border-earth-900/12 bg-white shadow-warm-md">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-chilli-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-chilli-600">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.secondaryTagline}</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-earth-900 sm:text-5xl">
              {siteConfig.storyHeading}
            </h1>
            <p lang="te" className="font-telugu text-base font-medium text-chilli-600">
              {siteConfig.teluguBrandName} · {siteConfig.tagline}
            </p>

            <div className="space-y-4 pt-2 text-sm leading-relaxed text-earth-700 sm:text-base">
              {siteConfig.brandStoryParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === siteConfig.brandStoryParagraphs.length - 1
                      ? 'rounded-2xl border border-turmeric-400/35 bg-turmeric-50 p-4 text-xs text-earth-800'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/shop">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore All Varieties
                </Button>
              </Link>
              <Link to="/recipes">
                <Button variant="outline" size="lg">
                  Serving Suggestions
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-earth-900/10 bg-earth-950">
              <VideoPlayer
                src="/media/videos/spice-grinding-loop.webm"
                poster="/media/images/telugu-kitchen-story.webp"
                alt="Traditional Telugu kitchen scene with stone mortar and pestle, brass tins, and sun-dried chillies"
                className="h-full w-full"
                badgeText="Illustrative Kitchen Story Reel"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/media/images/packaging-collection.webp"
                alt="Nanny Spices airtight jar and pouch packaging concept"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-earth-900/10 object-cover"
              />
              <img
                src="/media/images/andhra-meal-serving.webp"
                alt="Traditional Andhra meal served on banana leaf with podi, mango avakaya, and vadiyalu"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-earth-900/10 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Heritage Pillars */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Regional Spice Pairings',
            copy: 'Organized around authentic Telugu pantry categories: everyday spices, roasted leafy & seed podis, heritage veg pickles, bold non-veg pickles, crispy vadiyalu, and dried seafood.',
          },
          {
            title: 'Transparent Product Structure',
            copy: 'Every item tracks weight variants, spice intensity, dietary markers, allergens, and storage tips cleanly from centralized static configuration files.',
          },
          {
            title: 'Ready for Growth',
            copy: 'Designed so verified kitchen photography, FSSAI registration details, batch shelf-life records, and live payment APIs connect seamlessly before public launch.',
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-3xl border border-earth-900/10 bg-white p-6 shadow-warm-xs"
          >
            <h2 className="font-display text-xl font-bold text-earth-900">{pillar.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-earth-600">{pillar.copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
