import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Utensils } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { contentService } from '@/services/content.service';
import type { Recipe } from '@/types/domain';

export default function RecipesPage() {
  useSeoMetadata({
    title: 'Recipes & Serving Suggestions',
    description:
      'Discover traditional Telugu ways to enjoy Nanny Spices Karam Podi, Munagaku Podi, Mango Avakaya, Allam Pickle, Chicken Pickle, and crispy Vadiyalu.',
    canonicalPath: '/recipes',
  });

  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    contentService.getRecipes().then(setRecipes);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Recipes & Serving Suggestions' }]} />

      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-chilli-500">
          Andhra Culinary Pairings
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-earth-900 sm:text-5xl">
          Recipes & Serving Suggestions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-earth-600 sm:text-base">
          Simple, timeless combinations celebrating how podis, pickles, and vadiyalu elevate steaming white rice, breakfast tiffins, and weekend family meals.
        </p>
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
              <span className="absolute left-3 top-3 rounded-full bg-earth-950/85 px-3 py-1 text-[11px] font-semibold text-turmeric-300">
                {recipe.difficulty}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p lang="te" className="font-telugu text-xs font-medium text-chilli-600">
                  {recipe.teluguTitle}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-earth-900 group-hover:text-chilli-600">
                  {recipe.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-earth-600">
                  {recipe.subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-earth-900/8 pt-3.5 text-xs font-medium text-earth-600">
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
                  View Recipe <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
