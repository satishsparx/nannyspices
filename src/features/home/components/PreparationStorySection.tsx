import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

gsap.registerPlugin(ScrollTrigger);

interface PrepStep {
  step: number;
  title: string;
  teluguTitle: string;
  summary: string;
  image: string;
  video?: string;
  alt: string;
}

const PREPARATION_STEPS: PrepStep[] = [
  {
    step: 1,
    title: 'Selecting Ingredients',
    teluguTitle: 'నాణ్యమైన దినుసుల ఎంపిక',
    summary:
      'Illustrative sequence: showcasing whole sun-dried red chillies, aromatic curry leaves, turmeric rhizomes, mustard seeds, and whole spices thoughtfully selected for flavour balance.',
    image: '/media/images/prep-ingredients-cleaning.webp',
    alt: 'Whole sun-dried chillies, turmeric roots, and coriander seeds in a traditional bamboo tray',
  },
  {
    step: 2,
    title: 'Cleaning & Preparation',
    teluguTitle: 'శుభ్రపరచడం & ఆరబెట్టడం',
    summary:
      'Illustrative sequence: careful sorting, cleaning, and traditional sun-drying preparation aesthetics inspired by Telugu kitchen customs.',
    image: '/media/images/telugu-kitchen-story.webp',
    video: '/media/videos/spice-grinding-loop.webm',
    alt: 'Traditional Telugu kitchen table with bamboo tray and stone mortar',
  },
  {
    step: 3,
    title: 'Grinding Traditional Spices',
    teluguTitle: 'సాంప్రదాయ దంపుడు & పొడి తయారీ',
    summary:
      'Illustrative sequence: evoking the rich colour, coarse texture, and unmistakable roasted aroma of small-batch ground spices and podis.',
    image: '/media/images/podi-moringa-curryleaf.webp',
    alt: 'Coarsely textured traditional podis in ceramic stoneware bowls',
  },
  {
    step: 4,
    title: 'Preparing Pickles',
    teluguTitle: 'ఆంధ్ర పచ్చళ్ళ తయారీ',
    summary:
      'Illustrative sequence: bringing together tangy mango, ginger, and coastal proteins with aromatic mustard, garlic, and spiced gingelly oil.',
    image: '/media/images/pickle-mango-avakaya.webp',
    video: '/media/videos/pickle-showcase-loop.webm',
    alt: 'Classic Andhra mango avakaya pickle glowing in spiced mustard oil',
  },
  {
    step: 5,
    title: 'Packing Products',
    teluguTitle: 'భద్రమైన ప్యాకింగ్',
    summary:
      'Illustrative concept: airtight glass pickle jars and matte cream pouches designed to keep kitchen aromas intact until actual Nanny Spices packaging runs are photographed.',
    image: '/media/images/packaging-collection.webp',
    alt: 'Nanny Spices airtight glass jar and matte cream spice pouch packaging mockup',
  },
];

export function PreparationStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const stepCards = gsap.utils.toArray<HTMLElement>('.prep-step-card');
      stepCards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveStepIndex(idx),
          onEnterBack: () => setActiveStepIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentStep = PREPARATION_STEPS[activeStepIndex] ?? PREPARATION_STEPS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="craft-story-heading"
      className="heritage-border-top bg-cream-300/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="craft-story-heading">
          <SectionHeading
            eyebrow="Culinary Craft Showcase"
            title="From Whole Spice to Dining Table"
            teluguSubtitle="తయారీ దృశ్య ప్రదర్శన (Illustrative Visual Journey)"
            description="Follow our five-step illustrative culinary visual journey. Actual Nanny Spices kitchen production photographs and videos will replace these illustrative visuals once finalized."
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Step List */}
          <div className="space-y-4 lg:col-span-5">
            {PREPARATION_STEPS.map((item, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`prep-step-card w-full cursor-pointer rounded-3xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-chilli-500 bg-white shadow-warm-md'
                      : 'border-earth-900/10 bg-white/70 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                        isActive
                          ? 'bg-chilli-500 text-white'
                          : 'bg-cream-300 text-earth-800'
                      }`}
                    >
                      0{item.step}
                    </span>
                    <div>
                      <p lang="te" className="font-telugu text-[11px] text-chilli-600">
                        {item.teluguTitle}
                      </p>
                      <h3 className="font-display text-lg font-bold text-earth-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-earth-600 sm:text-sm">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Illustrative Visual Panel */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-earth-900/12 bg-white p-3 shadow-warm-lg">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-earth-950">
                <VideoPlayer
                  key={currentStep.step}
                  src={currentStep.video}
                  poster={currentStep.image}
                  alt={currentStep.alt}
                  className="h-full w-full"
                  badgeText={`Step 0${currentStep.step} · Illustrative Media`}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3">
                <div>
                  <p className="font-display text-base font-bold text-earth-900">
                    0{currentStep.step}. {currentStep.title}
                  </p>
                  <p className="text-xs text-earth-500">
                    Illustrative culinary representation — verified batch documentation coming soon.
                  </p>
                </div>
                <span className="rounded-full bg-cream-200 px-3 py-1 text-[11px] font-semibold text-earth-700">
                  {activeStepIndex + 1} / {PREPARATION_STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
