import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="heritage-border-top pattern-kolam bg-cream-100 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Dual Editorial Image Stack */}
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-earth-900/12 bg-white p-2.5 shadow-warm-lg">
            <img
              src="/media/images/telugu-kitchen-story.webp"
              alt="Traditional Telugu kitchen counter with stone mortar and pestle, brass tins, and sun-dried red chillies"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="mt-4 overflow-hidden rounded-3xl border border-earth-900/12 bg-white p-2 shadow-warm-md sm:absolute sm:-bottom-8 sm:right-6 sm:mt-0 sm:w-64">
            <img
              src="/media/images/packaging-collection.webp"
              alt="Nanny Spices airtight pickle jar and spice pouch packaging preview"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* Brand Narrative Copy */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="inline-flex items-center gap-2">
            <span className="h-px w-6 bg-chilli-500" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-chilli-500">
              {siteConfig.secondaryTagline}
            </span>
          </div>

          <h2
            id="brand-story-heading"
            className="mt-3 font-display text-3xl font-bold leading-tight text-earth-900 sm:text-4xl lg:text-[2.7rem]"
          >
            {siteConfig.storyHeading}
          </h2>

          <p lang="te" className="font-telugu mt-2 text-sm font-medium text-chilli-600">
            తెలుగు ఇంటి వంటల జ్ఞాపకాలు · నానీ స్పైసెస్
          </p>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-earth-700 sm:text-base">
            {siteConfig.brandStoryParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === siteConfig.brandStoryParagraphs.length - 1
                    ? 'rounded-2xl border border-earth-900/10 bg-cream-200/80 p-3.5 text-xs text-earth-600'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/our-story">
              <Button
                variant="primary"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Read Our Story
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
