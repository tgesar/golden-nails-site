// src/pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { FaRegHeart, FaRegCalendarCheck, FaRegClock, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import OpenStatus from '@/components/OpenStatus';
import ServicesDropdown from '@/components/ServicesDropdown';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import HoursList from '@/components/HoursList';

// Photos shown on the home page (files live in /public/images).
const work = [
  ['interior9.png', 'Pink nails with a rose tattoo'],
  ['interior11.png', 'Black French tip nails'],
  ['interior10.png', 'Deep red nails'],
  ['interior12.png', 'Nude nails with a heart'],
  ['interior13.png', 'Navy and silver nails'],
  ['interior14.png', 'Glitter holiday nails'],
];
// [file, alt text, grid span on desktop]
const salon = [
  ['interior3.png', 'Pedicure chairs and shop floor', 'md:col-span-2 md:row-span-2'],
  ['interior1.png', 'Vanity with orchids', ''],
  ['interior6.png', 'OPI polish display', ''],
  ['interior5.png', 'Spa pedicure chair', ''],
  ['interior8.png', 'Pedicure row with bubble wall', ''],
];

export default function Home() {
  const siteUrl = 'https://goldennailsmn.com'; // change if your final domain differs
  const ogImage = `${siteUrl}/images/og-image.jpg`; // add this image to your /public/images

  const schema = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "name": "Golden Nails",
    "url": siteUrl,
    "image": ogImage,
    "telephone": "+1-763-746-4049",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "7752 Hwy 55",
      "addressLocality": "Golden Valley",
      "addressRegion": "MN",
      "postalCode": "55427",
      "addressCountry": "US"
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "18:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "12:00", "closes": "17:00" }
    ],
    "sameAs": ["https://www.facebook.com/golden.nails.96"]
  };

  return (
    <>
      <Head>
        {/* Primary SEO */}
        <title>Golden Nails | Best Nail Salon in Golden Valley, MN</title>
        <meta
          name="description"
          content="Golden Nails is a family-owned nail salon in Golden Valley, MN offering luxury manicures, pedicures, and waxing. Book online 24/7 or walk in today."
        />
        <link rel="canonical" href={siteUrl} />

        {/* Open Graph / Social */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Golden Nails | Best Nail Salon in Golden Valley, MN" />
        <meta
          property="og:description"
          content="Experience professional manicures, pedicures, and waxing at Golden Nails. Trusted in Golden Valley since 2008."
        />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={ogImage} />

        {/* Optional Twitter card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Golden Nails | Golden Valley, MN" />
        <meta name="twitter:description" content="Luxury manicures, pedicures & waxing. Book online 24/7." />
        <meta name="twitter:image" content={ogImage} />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <div className="bg-cream text-ink">
        {/* HERO */}
        <Hero />

        {/* WHY US */}
        <section className="px-5 sm:px-8">
          <div className="max-w-5xl mx-auto grid gap-3 sm:grid-cols-3">
            {[
              [FaRegHeart, 'Family-owned since 2008', 'A tight-knit local team that treats you like family.'],
              [FaRegCalendarCheck, 'Book online 24/7', 'Pick your time with live availability, no calls needed.'],
              [FaRegClock, 'Walk-ins welcome', 'Stop by anytime during open hours. Weekends fill up fast.'],
            ].map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="flex gap-4 rounded-2xl bg-white border border-ink/5 shadow-soft p-5 h-full">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-deep"><Icon /></span>
                  <div><p className="font-semibold">{title}</p><p className="text-sm text-ink/60 mt-0.5">{text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-5 sm:px-8 pt-24">
          <div className="max-w-6xl mx-auto">
            <Reveal className="text-center mb-10">
              <p className="eyebrow mb-3">The menu</p>
              <h2 className="section-title">Services &amp; prices</h2>
              <p className="mt-4 text-lg text-ink/60">Pick a category to see everything we offer.</p>
            </Reveal>
            <ServicesDropdown />
          </div>
        </section>

        {/* OUR WORK */}
        <section className="pt-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow mb-3">Our work</p>
                <h2 className="section-title">Fresh from the chair</h2>
              </div>
              <Link href="/booking" className="btn btn-ghost">Book yours</Link>
            </Reveal>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 pb-2 lg:justify-center">
            {work.map(([src, alt]) => (
              <div key={src} className="relative shrink-0 snap-center w-[68vw] sm:w-64 aspect-[3/4] overflow-hidden rounded-3xl shadow-soft bg-brand-soft group">
                <Image src={`/images/${src}`} alt={alt} fill sizes="(max-width: 640px) 68vw, 256px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>
        </section>

        {/* THE SALON */}
        <section className="px-5 sm:px-8 pt-24">
          <div className="max-w-7xl mx-auto">
            <Reveal className="text-center mb-10">
              <p className="eyebrow mb-3">The salon</p>
              <h2 className="section-title">Relax. We've got this.</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 md:auto-rows-[190px]">
              {salon.map(([src, alt, span]) => (
                <Reveal key={src} className={`relative overflow-hidden rounded-3xl bg-brand-soft shadow-soft aspect-[4/5] md:aspect-auto ${span}`}>
                  <Image src={`/images/${src}`} alt={alt} fill sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* HOURS + VISIT */}
        <section className="px-5 sm:px-8 pt-24">
          <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="card p-8 h-full">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <h2 className="font-display text-2xl md:text-3xl font-semibold">Open hours</h2>
                  <OpenStatus className="!bg-brand-soft/60" />
                </div>
                <HoursList />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card p-8 h-full flex flex-col">
                <h2 className="font-display text-2xl md:text-3xl font-semibold mb-5">Visit us</h2>
                <ul className="space-y-4 text-[17px]">
                  <li className="flex gap-3"><FaMapMarkerAlt className="mt-1.5 text-brand-deep shrink-0" /> 7752 Hwy 55, Golden Valley, MN 55427</li>
                  <li className="flex gap-3"><FaPhoneAlt className="mt-1.5 text-brand-deep shrink-0" /> <a href="tel:+17637464049" className="hover:text-brand-deep">(763) 746-4049</a></li>
                </ul>
                <div className="mt-auto pt-8 flex flex-wrap gap-3">
                  <Link href="/location" className="btn btn-primary">Get directions</Link>
                  <a href="tel:+17637464049" className="btn btn-ghost">Call us</a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="px-5 sm:px-8 pt-24">
          <div className="max-w-6xl mx-auto">
            <Reveal className="text-center mb-10">
              <p className="eyebrow mb-3">Reviews</p>
              <h2 className="section-title">What our clients say</h2>
            </Reveal>
            <TestimonialsCarousel />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 sm:px-8 pt-24">
          <Reveal>
            <div className="max-w-5xl mx-auto rounded-[2rem] bg-ink text-white text-center px-6 py-14 md:py-20 relative overflow-hidden">
              <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
              <h2 className="relative font-display text-3xl md:text-5xl font-semibold">Ready for fresh nails?</h2>
              <p className="relative mt-4 text-white/70 text-lg">Book in under a minute, or walk in today.</p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/booking" className="btn btn-gold text-lg !px-8 !py-4">Book an appointment</Link>
                <a href="tel:+17637464049" className="btn border border-white/25 text-white hover:bg-white/10 text-lg !px-8 !py-4">Call (763) 746-4049</a>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
