import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import type { GalleryItem } from '@/types/domain';

export function CommunityGallerySection({ items }: { items: GalleryItem[] }) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section
      aria-labelledby="gallery-heading"
      className="heritage-border-top bg-cream-100/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="gallery-heading">
          <SectionHeading
            eyebrow="Kitchen Visual Journal"
            title="Inside Our Spice & Meal Gallery"
            teluguSubtitle="ఆంధ్ర వంటల మరియు ప్యాకేజింగ్ దృశ్యాలు"
            description="Browse illustrative food serving ideas, spice highlights, coastal delicacies, and packaging concepts. Click any frame to expand or watch the short clip."
            align="center"
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              aria-label={`Open ${item.title} in gallery lightbox`}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-3xl border border-earth-900/10 bg-cream-300 text-left shadow-warm-xs transition-all hover:-translate-y-1 hover:shadow-warm-md"
            >
              <img
                src={item.mediaType === 'video' ? item.poster ?? item.src : item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-earth-950/80 via-earth-950/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                aria-hidden="true"
              />

              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-earth-900 shadow-xs">
                {item.mediaType === 'video' ? (
                  <Play className="h-3.5 w-3.5 fill-chilli-500 text-chilli-500 translate-x-0.5" aria-hidden="true" />
                ) : (
                  <Camera className="h-3.5 w-3.5 text-earth-800" aria-hidden="true" />
                )}
              </span>

              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-turmeric-300">
                  {item.categoryLabel}
                </span>
                <p className="mt-0.5 line-clamp-2 font-display text-sm font-bold sm:text-base">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ''}
        description={
          selectedItem?.isIllustrative
            ? `${selectedItem.categoryLabel} · Illustrative Editorial Media`
            : selectedItem?.categoryLabel
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-earth-900/10 bg-earth-950">
              {selectedItem.mediaType === 'video' ? (
                <VideoPlayer
                  src={selectedItem.src}
                  poster={selectedItem.poster ?? ''}
                  alt={selectedItem.alt}
                  className="h-full w-full"
                  badgeText="Illustrative Culinary Video"
                />
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-lg text-sm leading-relaxed text-earth-700">
                {selectedItem.caption}
              </p>
              {selectedItem.linkedProductSlug && (
                <Link
                  to={`/products/${selectedItem.linkedProductSlug}`}
                  onClick={() => setSelectedItem(null)}
                >
                  <Button
                    variant="primary"
                    size="sm"
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Shop Featured Item
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
