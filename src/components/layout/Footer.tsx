import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { siteConfig } from '@/data/site-config';

export function Footer() {
  return (
    <footer className="relative border-t border-turmeric-400/20 bg-earth-950 pb-20 text-cream-200 lg:pb-0">
      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand Info */}
        <div className="space-y-4 lg:col-span-4">
          <BrandLogo darkSurface />
          <p className="text-sm leading-relaxed text-cream-200/80">
            Celebrating traditional Andhra & Telugu culinary essentials — vibrant ground spices, aromatic podis, vegetarian & non-vegetarian pickles, crisp vadiyalu, and sun-dried coastal delicacies.
          </p>
          <Link to="/contact" className="inline-flex text-sm font-semibold text-turmeric-300 underline underline-offset-4">
            Contact us
          </Link>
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
          <ul className="space-y-3 text-sm leading-relaxed text-cream-200/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
              <span>{siteConfig.contact.cityRegion}</span>
            </li>
            {siteConfig.contact.email && (
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-turmeric-300">{siteConfig.contact.email}</a>
              </li>
            )}
            {siteConfig.contact.phone && (
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden="true" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-turmeric-300">{siteConfig.contact.phone}</a>
              </li>
            )}
            {siteConfig.contact.fssaiNumber && <li>FSSAI Reg. No. {siteConfig.contact.fssaiNumber}</li>}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-cream-200/10 bg-earth-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-cream-300/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}.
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
