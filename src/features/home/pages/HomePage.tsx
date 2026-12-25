import { useEffect, useState } from 'react';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { siteConfig } from '@/data/site-config';
import { BestsellersSection } from '@/features/home/components/BestsellersSection';
import { BrandStorySection } from '@/features/home/components/BrandStorySection';
import { CategoryShowcaseSection } from '@/features/home/components/CategoryShowcaseSection';
import { ComboBuilderSection } from '@/features/home/components/ComboBuilderSection';
import { CommunityGallerySection } from '@/features/home/components/CommunityGallerySection';
import { HeroSection } from '@/features/home/components/HeroSection';
import { NonVegCollectionSection } from '@/features/home/components/NonVegCollectionSection';
import { PreparationStorySection } from '@/features/home/components/PreparationStorySection';
import { RecipesSection } from '@/features/home/components/RecipesSection';
import { SpiceExperienceSection } from '@/features/home/components/SpiceExperienceSection';
import { TestimonialsSection } from '@/features/home/components/TestimonialsSection';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { contentService } from '@/services/content.service';
import { productService } from '@/services/product.service';
import type {
  Category,
  GalleryItem,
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
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    Promise.all([
      productService.getCategories(),
      productService.getAllProducts(),
      productService.getBestsellers(10),
      contentService.getRecipes(),
      contentService.getTestimonials(),
      contentService.getGalleryItems(),
    ]).then(([cats, prods, best, recs, revs, gals]) => {
      setCategories(cats);
      setProducts(prods);
      setBestsellers(best);
      setRecipes(recs);
      setTestimonials(revs);
      setGallery(gals);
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
      <SpiceExperienceSection
        products={products}
        onQuickView={(product) => setQuickViewProduct(product)}
      />
      <PreparationStorySection />
      <NonVegCollectionSection
        products={products}
        onQuickView={(product) => setQuickViewProduct(product)}
      />
      <ComboBuilderSection products={products} categories={categories} />
      <BrandStorySection />
      <RecipesSection recipes={recipes} />
      <TestimonialsSection testimonials={testimonials} />
      <CommunityGallerySection items={gallery} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
