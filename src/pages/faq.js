// src/pages/faq.js
import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import PageHeader from '@/components/PageHeader';
import { SITE_URL, OG_IMAGE } from '@/utils/site';

export default function FAQ() {
  const faqs = [
    {
      question: 'Do you accept walk-ins or appointments only?',
      answer:
        'We accept both walk-ins and appointments! However, we recommend booking an appointment to ensure availability, especially during weekends or busy hours.',
    },
    {
      question: 'Are taxes included in the prices listed?',
      answer:
        'Taxes are included in the prices listed. Prices shown are final.',
    },
    {
      question: 'What kind of payment do you accept?',
      answer:
        'We accept cash, debit cards, MasterCard, Visa, and Amex. We do not accept checks or digital payment apps at this time.',
    },
    {
      question: 'What happens if I am running late for my appointment?',
      answer:
        "Please call us as soon as possible if you're running late. We hold appointments for 15 minutes. After that, your service may need to be shortened or rescheduled. If you’re over 15 minutes late, the appointment may be considered a 'no-show.'",
    },
    {
      question: 'Do you offer group bookings or events?',
      answer:
        'Yes! We welcome group bookings such as bridal parties, birthdays, or special events. Please contact us in advance so we can accommodate your group comfortably.',
    },
    {
      question: 'Is tipping required or expected?',
      answer:
        'Tips are not required but are always appreciated by our staff. The standard tipping amount is around 15–20% of your service total.',
    },
    {
      question: "What if I have a special request that's not listed on the service menu?",
      answer:
        'We’d love to help! Feel free to call us or send an email to goldennailsgv@gmail.com with your request. We’ll do our best to accommodate your needs.',
    },
    {
      question: 'Do you provide services for children?',
      answer:
        'Yes, we do! Kids are welcome and we offer child-friendly manicure and pedicure services.',
    },
    {
      question: 'Can I bring my own nail polish or tools?',
      answer:
        'Yes, you’re welcome to bring your own polish or tools. Just let your technician know at the start of your appointment.',
    },
    {
      question: 'What is your cancellation policy?',
      answer:
        'Please notify us at least 24 hours in advance to cancel or reschedule. No-shows or repeated last-minute cancellations may result in a blacklist.',
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (i) => setOpenIndex((prev) => (prev === i ? null : i));

  // Build FAQ schema once (for SEO rich results)
  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    }),
    [faqs]
  );

  return (
    <>
      <Head>
        <title>FAQ | Golden Nails Golden Valley, MN</title>
        <link rel="canonical" href={`${SITE_URL}/faq`} />
        <meta property="og:title" content="FAQ | Golden Nails Golden Valley, MN" />
        <meta property="og:url" content={`${SITE_URL}/faq`} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta
          name="description"
          content="Answers to the most common questions about Golden Nails in Golden Valley—walk-ins, booking, payments, running late, group bookings, and more."
        />
        {/* JSON-LD for FAQ Rich Results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <div className="relative">
        <div className="relative max-w-3xl mx-auto px-5 sm:px-6 pt-28 md:pt-36 pb-10">
          <div className="mb-12">
            <PageHeader eyebrow="Help" title="Frequently asked questions">
              Quick answers to the things we’re asked most.
            </PageHeader>
          </div>

          <div className="space-y-4">
            {faqs.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className={`rounded-2xl bg-white border shadow-soft transition ${isOpen ? 'border-brand/60' : 'border-ink/5 hover:border-ink/15'}`}
                >
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left min-h-[64px]"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                  >
                    <span className="text-[17px] md:text-lg font-semibold text-ink">
                      {item.question}
                    </span>
                    <svg
                      className={`h-5 w-5 shrink-0 text-brand-deep transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.17l3.71-2.94a.75.75 0 111.04 1.08l-4.24 3.36a.75.75 0 01-.94 0L5.21 8.31a.75.75 0 01.02-1.1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 md:px-6 pb-6 text-ink/70 leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-ink/55 mt-10">
            Still have questions?{' '}
            <a href="/contact" className="underline decoration-brand underline-offset-4 hover:text-ink">
              Contact us
            </a>{' '}
            and we’ll be happy to help.
          </p>
        </div>
      </div>
    </>
  );
}
