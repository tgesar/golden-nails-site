import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import OpenStatus from './OpenStatus';

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (i) => (reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] },
  });

  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24">
      {/* soft gold glow behind everything */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-brand/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr,0.95fr] gap-12 lg:gap-16 items-center">
        <div>
          <motion.p {...rise(0)} className="eyebrow mb-5">Family-owned · Golden Valley, MN · Since 2008</motion.p>
          <motion.h1 {...rise(1)} className="font-display text-[2.7rem] sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight">
            Premium nail care,<br />
            <span className="text-brand-deep">where beauty meets precision.</span>
          </motion.h1>
          <motion.p {...rise(2)} className="mt-6 max-w-xl text-lg text-ink/65 leading-relaxed">
            Manicures, pedicures, full sets and waxing from a team that treats you like family. Book online anytime, or just walk in.
          </motion.p>

          <motion.div {...rise(3)} className="mt-9 flex flex-wrap gap-3">
            <Link href="/booking" className="btn btn-primary text-lg !px-8 !py-4">Book an appointment</Link>
            <a href="#services" className="btn btn-ghost text-lg !px-8 !py-4">See services &amp; prices</a>
          </motion.div>

          <motion.div {...rise(4)} className="mt-8 flex flex-wrap items-center gap-3">
            <OpenStatus />
            <span className="inline-flex items-center rounded-full bg-white/80 border border-ink/10 px-3.5 py-1.5 text-sm font-medium">Walk-ins welcome</span>
          </motion.div>
        </div>

        {/* image stack: storefront + recent work */}
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } })}
          className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-lift bg-brand-soft">
            <Image src="/images/hero.png" alt="Golden Nails storefront in Golden Valley" fill priority
              sizes="(max-width: 1024px) 90vw, 520px" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-4 sm:-left-8 w-32 sm:w-40 aspect-[3/4] overflow-hidden rounded-2xl border-4 border-cream shadow-lift">
            <Image src="/images/interior11.png" alt="Nail art by our team" fill sizes="160px" className="object-cover" />
          </div>
          <div className="absolute -top-2 -right-1 sm:-right-4 rounded-2xl bg-white shadow-lift px-4 py-3 text-sm">
            <p className="font-semibold">Book online 24/7</p>
            <p className="text-ink/55">Live availability</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
