import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Utensils } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Recipe } from '@/types/domain';

export function RecipesSection({ recipes }: { recipes: Recipe[] }) {
  return (
    <section
      aria-labelledby="recipes-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="recipes-heading">
        <SectionHeading
          eyebrow="Serving Suggestions"
          title="Ways to Savour Andhra Traditions"
          teluguSubtitle="వంటకాల సూచనలు & తెలుగు భోజన జతలు"
          description="Simple, comforting ways to bring Nanny Spices powders, pickles, and vadiyalu to your everyday table."
          actionLabel="Explore All Recipes"
          actionTo="/recipes"
        />
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/recipes/${recipe.slug}`}
            className="group flex flex-col overflow-hidden rounded-3xl border border-earth-900/10 bg-white shadow-warm-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-300">
              <img
                src={recipe.image}
                alt={recipe.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-earth-950/80 px-3 py-1 text-[11px] font-semibold text-turmeric-300 backdrop-blur-xs">
                {recipe.featuredPairingLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p lang="te" className="font-telugu text-xs font-medium text-chilli-600">
                  {recipe.teluguTitle}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-earth-900 group-hover:text-chilli-600">
                  {recipe.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-earth-600">
                  {recipe.subtitle}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-earth-900/8 pt-3 text-xs font-medium text-earth-600">
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-chilli-500" aria-hidden="true" />
                    {recipe.prepTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Utensils className="h-3.5 w-3.5 text-curry-500" aria-hidden="true" />
                    {recipe.servings}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-chilli-600">
                  Read <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
