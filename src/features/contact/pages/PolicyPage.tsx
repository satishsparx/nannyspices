import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { formatPrice } from '@/utils/formatters';

export type PolicyType = 'shipping' | 'returns' | 'privacy' | 'terms';

const POLICY_COPY: Record<
  PolicyType,
  { title: string; subtitle: string; path: string; sections: Array<{ heading: string; body: string }> }
> = {
  shipping: {
    title: 'Shipping Policy',
    subtitle: 'Configurable delivery regions, dispatch expectations & fee thresholds',
    path: '/shipping-policy',
    sections: [
      {
        heading: 'Serviceable Regions (Configurable)',
        body: `Planned delivery coverage includes ${siteConfig.delivery.availableLocations.join(', ')}. Exact serviceable PIN codes are confirmed upon launch.`,
      },
      {
        heading: 'Delivery Fee Thresholds',
        body: `The preview storefront applies a sample delivery fee of ${formatPrice(siteConfig.delivery.standardCharge)}, waived automatically at ${formatPrice(siteConfig.delivery.freeDeliveryThreshold)}. ${siteConfig.delivery.estimatedDispatchNote}`,
      },
      {
        heading: 'Packaging Care',
        body: 'Pickles and dry products are intended for leak-resistant sealed jars and food-grade pouches designed to withstand transit cleanly.',
      },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    subtitle: 'Guidelines for food safety, damaged jars, and order discrepancies',
    path: '/return-refund-policy',
    sections: [
      {
        heading: 'Perishable & Food Safety Policy',
        body: 'Due to hygiene and food safety considerations, opened spice packs, podis, pickles, vadiyalu, and dried seafood are generally non-returnable unless damaged or defective upon delivery.',
      },
      {
        heading: 'Transit Damage or Missing Items',
        body: 'Once live operations begin, customers receiving damaged seals or incorrect items may share parcel unboxing photos with support within 24–48 hours for replacement or refund review.',
      },
      {
        heading: 'Demo Storefront Notice',
        body: 'No real commercial orders or monetary transactions occur on this static preview site.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How local browser storage and demo form details are handled',
    path: '/privacy-policy',
    sections: [
      {
        heading: 'Local Browser Storage Only',
        body: 'Your shopping cart, wishlist, recently viewed products, and demo order summaries are saved solely in your own browser’s LocalStorage. No personal data is transmitted to a remote database in this static version.',
      },
      {
        heading: 'WhatsApp Ordering Consent',
        body: 'When selecting WhatsApp Ordering, you review the exact message text before opening WhatsApp and control via checkbox whether your delivery address is included.',
      },
      {
        heading: 'Policy Updates',
        body: 'Full server-side privacy disclosures and cookie notices will be updated here once analytics or payment gateways are integrated.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Storefront preview terms, pricing accuracy, and illustrative media notice',
    path: '/terms-and-conditions',
    sections: [
      {
        heading: 'Illustrative Catalogue & Pricing',
        body: `All prices (INR), stock counts, sample ratings, descriptions, and media on ${siteConfig.brandName} are configurable static previews until verified by the business owner.`,
      },
      {
        heading: 'Allergens & Dietary Labels',
        body: 'Dietary indicators (Veg / Non-Veg) and allergen notes must be verified against physical batch packaging labels once production launches.',
      },
      {
        heading: 'Food Business Registration',
        body: siteConfig.contact.fssaiNumber
          ? `Registered under FSSAI No. ${siteConfig.contact.fssaiNumber}.`
          : 'Official FSSAI registration numbers and statutory details will be published prior to accepting live commercial orders.',
      },
    ],
  },
};

export default function PolicyPage({ type }: { type: PolicyType }) {
  const policy = POLICY_COPY[type];

  useSeoMetadata({
    title: policy.title,
    description: policy.subtitle,
    canonicalPath: policy.path,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: policy.title }]} />

      <div className="rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-xs sm:p-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-chilli-500">
          {siteConfig.brandName} Policies
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-earth-900 sm:text-4xl">
          {policy.title}
        </h1>
        <p className="mt-2 text-sm text-earth-600">{policy.subtitle}</p>

        <div className="mt-8 space-y-6 border-t border-earth-900/10 pt-6">
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-earth-900">
                {section.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-earth-700">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
