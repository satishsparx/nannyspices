import galleryRaw from '@/data/gallery.json';
import recipesRaw from '@/data/recipes.json';
import testimonialsRaw from '@/data/testimonials.json';
import type { GalleryItem, Recipe, Testimonial } from '@/types/domain';

const recipesData = recipesRaw as Recipe[];
const galleryData = galleryRaw as GalleryItem[];
const testimonialsData = testimonialsRaw as Testimonial[];

export const contentService = {
  async getRecipes(): Promise<Recipe[]> {
    return recipesData;
  },

  async getRecipeBySlug(slug: string): Promise<Recipe | null> {
    return recipesData.find((r) => r.slug === slug || r.id === slug) ?? null;
  },

  async getGalleryItems(): Promise<GalleryItem[]> {
    return galleryData;
  },

  async getTestimonials(): Promise<Testimonial[]> {
    return testimonialsData;
  },
};
