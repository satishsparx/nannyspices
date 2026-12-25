import { useEffect } from 'react';
import { siteConfig } from '@/data/site-config';
import type { Product } from '@/types/domain';

export interface SeoMetadataOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  productSchema?: Product | null;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export function useSeoMetadata(options: SeoMetadataOptions) {
  const { title, description, canonicalPath, image, productSchema } = options;

  useEffect(() => {
    const fullTitle = title.includes(siteConfig.brandName)
      ? title
      : `${title} | ${siteConfig.brandName}`;
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    if (image) {
      upsertMeta('property', 'og:image', image);
    }

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (siteConfig.siteUrl && canonicalPath) {
      const cleanBase = siteConfig.siteUrl.replace(/\/$/, '');
      const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
      const canonicalHref = `${cleanBase}${cleanPath}`;
      if (existingCanonical) {
        existingCanonical.href = canonicalHref;
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalHref;
        document.head.appendChild(link);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    const scriptId = 'nanny-spices-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    // Emit full Product structured data ONLY when production information is verified,
    // or safe descriptive schema when configured to do so.
    if (productSchema && productSchema.isProductionVerified) {
      const lowestPrice = Math.min(...productSchema.variants.map((v) => v.price));
      const inStock = productSchema.variants.some((v) => v.stock > 0);
      const schemaPayload: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: productSchema.name,
        description: productSchema.shortDescription,
        image: productSchema.images.map((img) => img.url),
        brand: {
          '@type': 'Brand',
          name: siteConfig.brandName,
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: siteConfig.currency.code,
          price: lowestPrice,
          availability: inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        },
      };

      if (productSchema.reviewsVerified && productSchema.reviewCount > 0) {
        schemaPayload.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: productSchema.rating,
          reviewCount: productSchema.reviewCount,
        };
      }

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schemaPayload);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById(scriptId);
      if (script) script.remove();
    };
  }, [title, description, canonicalPath, image, productSchema]);
}
