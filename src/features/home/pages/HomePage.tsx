import { useEffect, useState } from 'react';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { siteConfig } from '@/data/site-config';
import { BestsellersSection } from '@/features/home/components/BestsellersSection';
import { BrandStorySection } from '@/features/home/components/BrandStorySection';
import { CategoryShowcaseSection } from '@/features/home/components/CategoryShowcaseSection';
import { ComboBuilderSection } from '@/features/home/components/ComboBuilderSection';
import { HeroSection } from '@/features/home/components/HeroSection';
import { RecipesSection } from '@/features/home/components/RecipesSection';
import { TestimonialsSection } from '@/features/home/components/TestimonialsSection';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { contentService } from '@/services/content.service';
import { productService } from '@/services/product.service';
import type {
  Category,
  Product,
  Recipe,
  Testimonial,
} from '@/types/domain';

export default function HomePage() {
  useSeoMetadata({
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      'Authentic Andhra & Telugu spices, homemade-style podis, vegetarian & non-vegetarian pickles, traditional vadiyalu, and coastal dry seafood from Nanny Spices.',
    canonicalPath: '/',
    image: '/media/images/hero-andhra-spices.webp',
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const results = await Promise.allSettled([
        productService.getCategories().then((value) => { if (active) setCategories(value); }),
        productService.getAllProducts().then((value) => { if (active) setProducts(value); }),
        productService.getBestsellers(100).then((value) => { if (active) setBestsellers(value.filter((product) => product.categoryId !== 'dry-non-veg').slice(0, 10)); }),
        contentService.getRecipes().then((value) => { if (active) setRecipes(value); }),
        contentService.getTestimonials().then((value) => { if (active) setTestimonials(value); }),
      ]);
      if (active) setLoadFailed(results.some((result) => result.status === 'rejected'));
    };
    void load();
    return () => { active = false; };
  }, [loadAttempt]);

  return (
    <div>
      <HeroSection />
      {loadFailed && (
        <div role="alert" className="mx-auto max-w-7xl px-4 py-4 text-sm text-earth-800">
          Some collections could not be loaded.{' '}
          <button type="button" className="font-semibold text-chilli-600 underline" onClick={() => { setLoadFailed(false); setLoadAttempt((n) => n + 1); }}>
            Try again
          </button>
        </div>
      )}
      <CategoryShowcaseSection categories={categories} products={products} />
      <BestsellersSection
        products={bestsellers}
        onQuickView={(product) => setQuickViewProduct(product)}
      />
      <BrandStorySection />
      <TestimonialsSection testimonials={testimonials} />
      <ComboBuilderSection products={products} categories={categories} />
      <RecipesSection recipes={recipes} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
