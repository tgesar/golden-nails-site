import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import PageHeader from '@/components/PageHeader';
import Seo from '@/components/Seo';
import HoursList from '@/components/HoursList';
import OpenStatus from '@/components/OpenStatus';

export default function Location() {
  return (
    <>
      <Seo title="Location & Hours | Golden Nails Golden Valley, MN" description="Find Golden Nails at 7752 Hwy 55, Golden Valley, MN 55427. See opening hours, get directions, or call (763) 746-4049." path="/location" />
      <section className="pt-28 md:pt-36 pb-10 px-5 sm:px-8">
        <PageHeader title="Our location">
          7752 Hwy 55, Golden Valley, MN 55427
        </PageHeader>

        <div className="max-w-6xl mx-auto mt-12 grid lg:grid-cols-[1.5fr,1fr] gap-6">
          <div className="card overflow-hidden p-2 bg-brand-soft">
            <iframe
              title="Golden Nails Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2812.7605996600274!2d-93.3813623!3d44.984396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52b334feb064256f%3A0x1df10c1e3836c302!2sGolden%20Nails!5e0!3m2!1sen!2sus!4v1691549917767!5m2!1sen!2sus"
              width="100%"
              height="450"
              allowFullScreen=""
              loading="lazy"
              className="w-full h-[360px] md:h-[500px] border-0 rounded-2xl"
            ></iframe>
          </div>

          <div className="space-y-6">
            <div className="card p-7">
              <h2 className="font-display text-2xl font-semibold mb-4">Get here</h2>
              <ul className="space-y-3 text-[17px]">
                <li className="flex gap-3"><FaMapMarkerAlt className="mt-1.5 text-brand-deep shrink-0" /> 7752 Hwy 55, Golden Valley, MN 55427</li>
                <li className="flex gap-3"><FaPhoneAlt className="mt-1.5 text-brand-deep shrink-0" /> <a href="tel:+17637464049" className="tabular-nums underline decoration-ink/20 underline-offset-4 hover:text-brand-deep">(763) 746-4049</a></li>
              </ul>
              <a
                href="https://www.google.com/maps/place/Golden+Nails/@44.984396,-93.3813623,17z/data=!3m1!4b1!4m6!3m5!1s0x52b334feb064256f:0x1df10c1e3836c302!8m2!3d44.9843922!4d-93.3787874!16s%2Fg%2F1v3kmqfg?entry=ttu&g_ep=EgoyMDI1MDcyMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full mt-6"
              >
                Get directions
              </a>
            </div>
            <div className="card p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="font-display text-2xl font-semibold">Hours</h2>
                <OpenStatus className="!bg-brand-soft/60" />
              </div>
              <HoursList />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
