import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Quote, Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site-config';
import type { Testimonial } from '@/types/domain';

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const shouldRender =
    siteConfig.features.hasVerifiedTestimonials ||
    (import.meta.env.DEV && siteConfig.features.showDemoTestimonialsInDev);

  if (!shouldRender || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="heritage-border-top bg-cream-300/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="testimonials-heading">
          <SectionHeading
            eyebrow={
              siteConfig.features.hasVerifiedTestimonials
                ? 'Customer Stories'
                : 'Development Preview · Demo Sample Testimonials'
            }
            title="Voices From Telugu Dining Tables"
            description={
              siteConfig.features.hasVerifiedTestimonials
                ? 'Verified notes from families enjoying Nanny Spices.'
                : 'Sample demo testimonials displayed during development only. Automatically hidden in production builds until verified customer reviews are published.'
            }
            align="center"
          />
        </div>

        <div className="mt-10">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-11!"
          >
            {testimonials.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-xs">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-turmeric-400">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      {review.isDemoSample && (
                        <span className="rounded-full bg-cream-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-earth-600">
                          Demo Sample
                        </span>
                      )}
                    </div>

                    <Quote
                      className="mt-4 h-6 w-6 text-chilli-500/30"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-sm leading-relaxed text-earth-700">
                      “{review.quote}”
                    </p>
                    {review.teluguQuote && (
                      <p lang="te" className="font-telugu mt-2 text-xs text-earth-500">
                        {review.teluguQuote}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-earth-900/8 pt-3.5">
                    <p className="font-display text-base font-bold text-earth-900">
                      {review.customerName}
                    </p>
                    <p className="text-xs text-earth-500">
                      {review.location} · {review.productOrdered}
                    </p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
