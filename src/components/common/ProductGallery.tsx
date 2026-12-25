import { useState } from 'react';
import { Expand, Play, ZoomIn } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import type { ProductImage } from '@/types/domain';

export function ProductGallery({
  images,
  productName,
  videoUrl,
  videoPoster,
}: {
  images: ProductImage[];
  productName: string;
  videoUrl?: string;
  videoPoster?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [lensPosition, setLensPosition] = useState<{ x: number; y: number } | null>(null);

  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3.5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-earth-900/12 bg-cream-300 shadow-warm-sm">
        {showVideo && videoUrl ? (
          <VideoPlayer
            src={videoUrl}
            poster={videoPoster ?? currentImage?.url ?? ''}
            alt={`${productName} culinary reel`}
            className="h-full w-full"
            badgeText="Illustrative Culinary Preview"
          />
        ) : (
          <div
            className="relative h-full w-full cursor-zoom-in overflow-hidden"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setLensPosition({ x, y });
            }}
            onMouseLeave={() => setLensPosition(null)}
            onClick={() => setIsZoomModalOpen(true)}
          >
            <img
              src={currentImage?.url}
              alt={currentImage?.alt ?? productName}
              style={
                lensPosition
                  ? {
                      transform: 'scale(1.65)',
                      transformOrigin: `${lensPosition.x}% ${lensPosition.y}%`,
                    }
                  : undefined
              }
              className="h-full w-full object-cover transition-transform duration-200 ease-out"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-earth-950/75 px-3 py-1 text-[11px] font-medium text-cream-100 backdrop-blur-xs">
              {currentImage?.isIllustrative ? 'Illustrative Product Visual' : productName}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomModalOpen(true);
              }}
              aria-label="Open full-screen image zoom"
              className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-earth-900 shadow-xs backdrop-blur-xs transition hover:bg-white hover:text-chilli-500"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex flex-wrap items-center gap-2.5">
        {images.map((img, index) => {
          const isActive = !showVideo && activeIndex === index;
          return (
            <button
              key={`${img.url}-${index}`}
              type="button"
              onClick={() => {
                setShowVideo(false);
                setActiveIndex(index);
              }}
              aria-label={`View image ${index + 1} for ${productName}`}
              className={`relative h-16 w-20 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                isActive
                  ? 'border-chilli-500 ring-2 ring-chilli-500/20'
                  : 'border-earth-900/15 opacity-75 hover:opacity-100'
              }`}
            >
              <img src={img.url} alt="" className="h-full w-full object-cover" />
            </button>
          );
        })}

        {videoUrl && (
          <button
            type="button"
            onClick={() => setShowVideo(true)}
            aria-label={`Watch culinary reel for ${productName}`}
            className={`flex h-16 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 bg-earth-900 text-cream-100 transition-all ${
              showVideo
                ? 'border-turmeric-400 ring-2 ring-turmeric-400/25'
                : 'border-earth-900/20 opacity-85 hover:opacity-100'
            }`}
          >
            <Play className="h-4 w-4 fill-turmeric-400 text-turmeric-400" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-wider">Reel</span>
          </button>
        )}

        {!showVideo && (
          <button
            type="button"
            onClick={() => setIsZoomModalOpen(true)}
            className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-earth-900/15 bg-white px-3 py-1.5 text-xs font-medium text-earth-700 hover:border-chilli-500 hover:text-chilli-600"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand</span>
          </button>
        )}
      </div>

      <Modal
        isOpen={isZoomModalOpen}
        onClose={() => setIsZoomModalOpen(false)}
        title={productName}
        description="High-resolution illustrative product view"
        maxWidthClass="max-w-4xl"
      >
        <div className="overflow-hidden rounded-2xl border border-earth-900/10 bg-cream-200">
          <img
            src={currentImage?.url}
            alt={currentImage?.alt ?? productName}
            className="max-h-[70dvh] w-full object-contain"
          />
        </div>
      </Modal>
    </div>
  );
}
