import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { formatPrice } from '@/utils/formatters';

const FAQ_ITEMS: AccordionItemData[] = [
  {
    id: 'demo-status',
    title: 'Is this Nanny Spices website live with real payments right now?',
    content: (
      <p>
        This storefront currently runs in interactive static-data demo mode. Prices, stock counts, sample descriptions, ratings, and checkout confirmations demonstrate the complete user experience until business owner batch confirmations and live backend/payment gateways are connected.
      </p>
    ),
  },
  {
    id: 'whatsapp-ordering',
    title: 'How does WhatsApp ordering work?',
    content: (
      <p>
        During checkout, select <strong>Order via WhatsApp</strong>. You can preview the itemized message (product names, selected pack weights, quantities, individual INR prices, total, and optional consented delivery address), copy it, or open WhatsApp directly using the configured business number in <code>src/data/site-config.ts</code>.
      </p>
    ),
  },
  {
    id: 'pack-weights',
    title: 'What pack sizes are available across products?',
    content: (
      <p>
        Pack variants are configured per product in <code>src/data/products.json</code> — generally 100g, 250g, 500g, and 1kg for spices/podis and 250g, 500g, and 1kg for pickles and dry coastal varieties.
      </p>
    ),
  },
  {
    id: 'delivery-rates',
    title: 'What are the configured sample delivery charges?',
    content: (
      <p>
        Sample delivery is configured at {formatPrice(siteConfig.delivery.standardCharge)} per order, with free delivery estimates for orders above {formatPrice(siteConfig.delivery.freeDeliveryThreshold)}. Both values can be updated centrally in <code>src/data/site-config.ts</code>.
      </p>
    ),
  },
  {
    id: 'storage-care',
    title: 'How should homemade-style pickles and podis be stored?',
    content: (
      <p>
        Always use a clean, completely dry spoon when scooping pickles or podis. Keep spice pouches and vadiyalu tins tightly sealed away from moisture, and refrigerate non-vegetarian or low-oil pickles after opening once verified shelf-life guidance is confirmed on batch labels.
      </p>
    ),
  },
];

export default function FaqPage() {
  useSeoMetadata({
    title: 'Frequently Asked Questions',
    description:
      'Answers about Nanny Spices product variants, WhatsApp ordering, storage care, delivery estimates, and storefront setup.',
    canonicalPath: '/faq',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} />

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-chilli-500">
          Help & Storefront Guide
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-earth-900 sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-earth-600">
          Everything you need to know about browsing, configuring, and ordering from Nanny Spices.
        </p>
      </div>

      <Accordion items={FAQ_ITEMS} defaultOpenId="demo-status" allowMultiple />

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-earth-900/12 bg-white p-6">
        <div>
          <h2 className="font-display text-xl font-bold text-earth-900">Still have questions?</h2>
          <p className="text-xs text-earth-600">Reach out via our contact form or explore the shop.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/contact">
            <Button variant="primary" size="sm">Contact Us</Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" size="sm">Browse Shop</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
