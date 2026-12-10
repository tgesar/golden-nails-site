import React from 'react';
import Reveal from './Reveal';

const testimonials = [
  {
    name: 'Elizabeth Brown',
    services: 'Acrylic Nails',
    stars: '★★★★★',
    quote: 'I feel very lucky to have found a nail artist who I trust… Thank you Yen!',
  },
  {
    name: 'Kim D',
    services: 'Manicure, Nail Art, Nail Designs',
    stars: '★★★★★',
    quote: 'I had a walk in appointment… thanks again V!',
  },
  {
    name: 'Jessica Stanchfield',
    services: 'Pedicure, Manicure',
    stars: '★★★★★',
    quote: 'I have been going here for 5 years and will only see Mike. He is knowledgeable, artistic, I show him a picture and he nails it everytime. He is truly amazing and I recommend him to everyone!',
  },
];

export default function TestimonialsCarousel() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, idx) => (
          <Reveal key={idx} delay={idx * 0.08} className="h-full">
            <figure className="card h-full p-7 flex flex-col">
              <p className="text-brand-deep text-lg tracking-widest" aria-label="5 out of 5 stars">{t.stars}</p>
              <blockquote className="mt-3 text-[17px] leading-relaxed text-ink/80 flex-1">“{t.quote}”</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-ink/10">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink/70">{t.services}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a
          href="https://www.google.com/maps/place/Golden+Nails/@44.9843922,-93.683658,11z/data=!4m12!1m2!2m1!1sgolden+nails!3m8!1s0x52b334feb064256f:0x1df10c1e3836c302!8m2!3d44.9843922!4d-93.3787874!9m1!1b1!15sCgxnb2xkZW4gbmFpbHNaDiIMZ29sZGVuIG5haWxzkgEKbmFpbF9zYWxvbqoBRhABKhAiDGdvbGRlbiBuYWlscygAMh4QASIayrZ971RUbbICLYYSTx8Bx3SFaACpg81GYN4yEBACIgxnb2xkZW4gbmFpbHPgAQA!16s%2Fg%2F1v3kmqfg?entry=ttu&g_ep=EgoyMDI1MDcyMy4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Read more reviews on Google
        </a>
      </div>
    </div>
  );
}
