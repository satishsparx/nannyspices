import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  subject: z.string().trim().min(3, 'Please include a short subject.'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  useSeoMetadata({
    title: 'Contact Us',
    description: 'Reach out to Nanny Spices regarding bulk orders, enquiries, or store details.',
    canonicalPath: '/contact',
  });

  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (values: ContactFormValues) => {
    setSubmittedData(values);
    reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-chilli-500">
              We’d Love to Hear From You
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-earth-900 sm:text-4xl">
              Contact Nanny Spices
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-earth-600">
              Have a question about our Andhra spices, bulk festive boxes, or upcoming product launches? Review our configurable business details below.
            </p>
          </div>

          <div className="space-y-4 rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-xs text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-chilli-500" aria-hidden="true" />
              <div>
                <p className="font-bold text-earth-900">Kitchen & Dispatch Region</p>
                <p className="text-xs text-earth-600">
                  {siteConfig.contact.cityRegion} · {siteConfig.contact.addressLine}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-chilli-500" aria-hidden="true" />
              <div>
                <p className="font-bold text-earth-900">Email</p>
                <p className="text-xs text-earth-600">{siteConfig.contact.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-chilli-500" aria-hidden="true" />
              <div>
                <p className="font-bold text-earth-900">Phone</p>
                <p className="text-xs text-earth-600">{siteConfig.contact.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-curry-500" aria-hidden="true" />
              <div>
                <p className="font-bold text-earth-900">WhatsApp Enquiries</p>
                <p className="text-xs text-earth-600">
                  {siteConfig.contact.whatsappConfigured
                    ? `Active on +${siteConfig.contact.whatsappNumber}`
                    : 'Configurable in src/data/site-config.ts / VITE_WHATSAPP_NUMBER'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-chilli-500" aria-hidden="true" />
              <div>
                <p className="font-bold text-earth-900">Support Hours</p>
                <p className="text-xs text-earth-600">{siteConfig.contact.workingHours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-md sm:p-8">
            <h2 className="font-display text-2xl font-bold text-earth-900">
              Send an Enquiry (Demo Preview)
            </h2>
            <p className="mt-1 text-xs text-earth-500">
              Because no live backend is attached yet, submitting validates locally and displays an honest preview confirmation.
            </p>

            {submittedData ? (
              <div className="mt-6 rounded-2xl border border-curry-500/30 bg-curry-50 p-5 text-sm text-earth-900">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-curry-600" aria-hidden="true" />
                  <div>
                    <p className="font-bold">
                      Demo Enquiry Validated for {submittedData.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-earth-700">
                      Your message (“{submittedData.subject}”) was validated locally in demo mode. No external email or server submission occurred.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send Another Demo Message
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-earth-800">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      {...register('name')}
                      className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm focus:border-chilli-500 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-chilli-600" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-earth-800">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register('email')}
                      className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm focus:border-chilli-500 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-chilli-600" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold text-earth-800">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      {...register('phone')}
                      className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm focus:border-chilli-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-bold text-earth-800">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      {...register('subject')}
                      className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm focus:border-chilli-500 focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-chilli-600" role="alert">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-earth-800">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    {...register('message')}
                    className="w-full rounded-xl border border-earth-900/20 bg-cream-100/60 p-3.5 text-sm focus:border-chilli-500 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-chilli-600" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="primary" size="lg">
                  Preview Submit Enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
