import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, Sparkles, Utensils } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/common/ProductCard';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { VideoPlayer } from '@/components/ui/VideoPlayer';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { contentService } from '@/services/content.service';
import { productService } from '@/services/product.service';
import type { Product, Recipe } from '@/types/domain';

export default function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [loadedState, setLoadedState] = useState<{
    slug: string;
    recipe: Recipe | null;
    pairedProducts: Product[];
  }>({ slug: '', recipe: null, pairedProducts: [] });
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    contentService.getRecipeBySlug(slug).then(async (found) => {
      if (!active) return;
      const products = found
        ? await productService.getProductsByIds(found.relatedProductIds)
        : [];
      if (active) {
        setLoadedState({ slug, recipe: found, pairedProducts: products });
      }
    });

    return () => {
      active = false;
    };
  }, [slug]);

  const loaded = !slug || loadedState.slug === slug;
  const recipe = loadedState.slug === slug ? loadedState.recipe : null;
  const pairedProducts = loadedState.slug === slug ? loadedState.pairedProducts : [];

  useSeoMetadata({
    title: recipe ? recipe.title : 'Recipe Details',
    description: recipe?.subtitle ?? 'Traditional Andhra serving suggestions from Nanny Spices.',
    canonicalPath: recipe ? `/recipes/${recipe.slug}` : undefined,
    image: recipe?.image,
  });

  if (!loaded) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-earth-600">
        Loading recipe details...
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={<Utensils className="h-6 w-6" aria-hidden="true" />}
          title="Recipe not found"
          description="Explore our full collection of traditional serving suggestions and Andhra meal pairings."
          action={
            <Link to="/recipes">
              <Button variant="primary">View All Recipes</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Recipes', to: '/recipes' },
          { label: recipe.title },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-earth-900/12 bg-earth-950 shadow-warm-md">
            <VideoPlayer
              src={recipe.videoUrl}
              poster={recipe.videoPoster ?? recipe.image}
              alt={recipe.imageAlt}
              className="h-full w-full"
              badgeText="Illustrative Serving Clip"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <span className="inline-block rounded-full bg-chilli-50 px-3 py-1 text-xs font-bold text-chilli-600">
            {recipe.featuredPairingLabel}
          </span>
          <h1 className="font-display text-3xl font-bold leading-tight text-earth-900 sm:text-4xl">
            {recipe.title}
          </h1>
          <p lang="te" className="font-telugu text-base font-medium text-chilli-600">
            {recipe.teluguTitle}
          </p>
          <p className="text-sm leading-relaxed text-earth-700 sm:text-base">{recipe.subtitle}</p>

          <div className="flex flex-wrap gap-4 border-y border-earth-900/10 py-3.5 text-xs font-semibold text-earth-700">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-chilli-500" aria-hidden="true" />
              Prep Time: {recipe.prepTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-curry-500" aria-hidden="true" />
              Yield: {recipe.servings}
            </span>
          </div>

          <div className="rounded-2xl border border-turmeric-400/35 bg-turmeric-50 p-4 text-xs leading-relaxed text-earth-800">
            <p className="flex items-center gap-1.5 font-bold text-earth-900">
              <Sparkles className="h-4 w-4 text-turmeric-600" aria-hidden="true" />
              Kitchen Serving Tip
            </p>
            <p className="mt-1">{recipe.servingTip}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="rounded-3xl border border-earth-900/10 bg-white p-6 md:col-span-5">
          <h2 className="font-display text-xl font-bold text-earth-900">Ingredients Needed</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-earth-700">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-earth-900/10 bg-white p-6 md:col-span-7">
          <h2 className="font-display text-xl font-bold text-earth-900">Preparation Steps</h2>
          <ol className="mt-4 space-y-4">
            {recipe.steps.map((step) => (
              <li key={step.stepNumber} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chilli-500 font-display text-sm font-bold text-white">
                  {step.stepNumber}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-earth-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-earth-600">
                    {step.instruction}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {pairedProducts.length > 0 && (
        <section className="mt-14 border-t border-earth-900/10 pt-10">
          <h2 className="font-display text-2xl font-bold text-earth-900">
            Shop Items Used in This Pairing
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pairedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
