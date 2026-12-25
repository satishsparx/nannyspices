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

  useEffect(() => {
    Promise.all([
      productService.getCategories(),
      productService.getAllProducts(),
      productService.getBestsellers(10),
      contentService.getRecipes(),
      contentService.getTestimonials(),
    ]).then(([cats, prods, best, recs, revs]) => {
      setCategories(cats);
      setProducts(prods);
      setBestsellers(best);
      setRecipes(recs);
      setTestimonials(revs);
    });
  }, []);

  return (
    <div>
      <HeroSection />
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
