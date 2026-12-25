import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export function Footer() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = (data: NewsletterFormValues) => {
    setSubmittedEmail(data.email);
    reset();
  };

  return (
    <footer className="relative border-t border-turmeric-400/20 bg-earth-950 pb-20 text-cream-200 lg:pb-0">
      {/* Newsletter Strip */}
      <div className="pattern-kolam-dark border-b border-cream-200/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-turmeric-300">
              From Our Kitchen to Your Heart
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Stay updated on seasonal pickles & fresh spice releases
            </h2>
            <p className="mt-2 text-sm text-cream-300/80">
              Preview our newsletter signup experience. Because this storefront runs on static data, submissions show an honest local demo confirmation.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submittedEmail ? (
              <div className="flex items-start gap-3 rounded-2xl border border-curry-400/40 bg-curry-900/50 p-4 text-sm text-cream-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    Demo Preview Confirmed for {submittedEmail}
                  </p>
                  <p className="mt-1 text-xs text-cream-200/80">
                    Your email passed validation locally in demo mode. No external mailing list was contacted because backend email integration is not yet connected.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="mt-2 cursor-pointer text-xs font-semibold text-turmeric-300 underline"
                  >
                    Try another email
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    placeholder="Enter your email address"
                    {...register('email')}
                    className="h-12 flex-1 rounded-full border border-cream-200/20 bg-earth-900 px-5 text-sm text-white placeholder:text-cream-300/50 focus:border-turmeric-400 focus:outline-none"
                  />
                  <Button type="submit" variant="secondary" size="lg">
                    Preview Subscribe
                  </Button>
                </div>
                {errors.email && (
                  <p className="pl-4 text-xs text-turmeric-300" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand Info */}
        <div className="space-y-4 lg:col-span-4">
          <BrandLogo darkSurface />
          <p className="text-sm leading-relaxed text-cream-200/80">
            Celebrating traditional Andhra & Telugu culinary essentials — vibrant ground spices, aromatic podis, vegetarian & non-vegetarian pickles, crisp vadiyalu, and sun-dried coastal delicacies.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Nanny Spices on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-200/20 text-cream-200 transition hover:border-turmeric-400 hover:text-turmeric-300"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="Nanny Spices on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-200/20 text-cream-200 transition hover:border-turmeric-400 hover:text-turmeric-300"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Nanny Spices on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-200/20 text-cream-200 transition hover:border-turmeric-400 hover:text-turmeric-300"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <Link
              to="/checkout"
              aria-label="WhatsApp order preview"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-cream-200/20 px-3.5 text-xs font-semibold text-cream-200 transition hover:border-turmeric-400 hover:text-turmeric-300"
            >
              <MessageCircle className="h-3.5 w-3.5 text-turmeric-300" aria-hidden="true" />
              <span>WhatsApp Order Preview</span>
            </Link>
          </div>
        </div>

        {/* Shop Categories */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-base font-bold text-white">Shop Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-200/75">
            <li>
              <Link to="/category/spices" className="hover:text-turmeric-300">
                Spices & Masala Powders
              </Link>
            </li>
            <li>
              <Link to="/category/traditional-podis" className="hover:text-turmeric-300">
                Traditional Podis
              </Link>
            </li>
            <li>
              <Link to="/category/veg-pickles" className="hover:text-turmeric-300">
                Vegetarian Pickles
              </Link>
            </li>
            <li>
              <Link to="/category/non-veg-pickles" className="hover:text-turmeric-300">
                Non-Vegetarian Pickles
              </Link>
            </li>
            <li>
              <Link to="/category/vadiyalu" className="hover:text-turmeric-300">
                Traditional Vadiyalu
              </Link>
            </li>
            <li>
              <Link to="/category/dry-non-veg" className="hover:text-turmeric-300">
                Dry Non-Vegetarian Products
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links & Policies */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-base font-bold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-200/75">
            <li>
              <Link to="/shop" className="hover:text-turmeric-300">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/our-story" className="hover:text-turmeric-300">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/recipes" className="hover:text-turmeric-300">
                Recipes & Serving Ideas
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-turmeric-300">
                Frequently Asked Questions
              </Link>
            </li>
            <li>
              <Link to="/shipping-policy" className="hover:text-turmeric-300">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="/return-refund-policy" className="hover:text-turmeric-300">
                Return & Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Legal */}
        <div className="space-y-3 lg:col-span-3">
          <h3 className="font-display text-base font-bold text-white">Contact & Details</h3>
          <ul className="space-y-2.5 text-xs leading-relaxed text-cream-200/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
              <span>
                {siteConfig.contact.cityRegion} — {siteConfig.contact.addressLine}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
              <span>{siteConfig.contact.phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
              <span>
                {siteConfig.contact.whatsappConfigured
                  ? `WhatsApp Ordering Active (+${siteConfig.contact.whatsappNumber})`
                  : 'WhatsApp business number configurable via site-config.ts / VITE_WHATSAPP_NUMBER'}
              </span>
            </li>
          </ul>

          <div className="rounded-xl border border-cream-200/10 bg-earth-900/70 p-3 text-[11px] text-cream-300/85">
            {siteConfig.contact.fssaiNumber ? (
              <p>
                <strong>FSSAI Reg. No.:</strong> {siteConfig.contact.fssaiNumber}
              </p>
            ) : (
              <p>
                <strong>Food Business Registration:</strong> Verified FSSAI details will be published here once finalized.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-cream-200/10 bg-earth-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-cream-300/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Storefront demo preview with sample catalogue data.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-turmeric-300">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-turmeric-300">
              Terms & Conditions
            </Link>
            <Link to="/contact" className="hover:text-turmeric-300">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
