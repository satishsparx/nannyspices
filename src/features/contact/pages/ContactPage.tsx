import { useState, type FormEvent } from 'react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  useSeoMetadata({ title: 'Contact Us', description: 'Contact Nanny Spices for product and bulk order enquiries.', canonicalPath: '/contact' });
  const [prepared, setPrepared] = useState(false);
  const email = siteConfig.contact.email;
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject') ?? ''));
    const body = encodeURIComponent(`${data.get('message')}

From: ${data.get('name')}
Reply to: ${data.get('email')}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      <h1 className="font-display text-3xl font-bold text-earth-900 sm:text-4xl">Contact Nanny Spices</h1>
      <p className="mt-3 text-base text-earth-700">For product questions and bulk order enquiries.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl bg-cream-100 p-5 text-sm text-earth-800">
          <h2 className="font-display text-xl font-bold">Contact details</h2>
          <p>{siteConfig.contact.cityRegion}</p>
          {siteConfig.contact.addressLine && <p>{siteConfig.contact.addressLine}</p>}
          {email && <p><a className="text-chilli-600 underline" href={`mailto:${email}`}>{email}</a></p>}
          {siteConfig.contact.phone && <p><a className="text-chilli-600 underline" href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a></p>}
          {siteConfig.contact.whatsappConfigured && <p><a className="text-chilli-600 underline" href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}>WhatsApp enquiries</a></p>}
          {siteConfig.contact.workingHours && <p>{siteConfig.contact.workingHours}</p>}
          {!email && !siteConfig.contact.phone && !siteConfig.contact.whatsappConfigured && <p>Direct contact details are not available yet.</p>}
          <Link to="/faq" className="inline-block font-semibold text-chilli-600 underline">Read frequently asked questions</Link>
        </section>
        {email && (
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-earth-900/15 bg-white p-5">
            <h2 className="font-display text-xl font-bold">Prepare an email</h2>
            {['name', 'email', 'subject'].map((field) => (
              <label key={field} className="block text-sm font-semibold capitalize">
                {field}
                <input name={field} type={field === 'email' ? 'email' : 'text'} required className="mt-1 block h-11 w-full rounded-lg border border-earth-900/25 px-3 font-normal" />
              </label>
            ))}
            <label className="block text-sm font-semibold">Message
              <textarea name="message" required rows={4} className="mt-1 block w-full rounded-lg border border-earth-900/25 p-3 font-normal" />
            </label>
            <button className="min-h-11 rounded-full bg-chilli-500 px-5 text-sm font-semibold text-white" type="submit">Open email app</button>
            {prepared && <p role="status" className="text-sm text-earth-700">Your email app should open with the enquiry ready to send.</p>}
          </form>
        )}
      </div>
    </div>
  );
}
