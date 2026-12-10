import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import OpenStatus from './OpenStatus';
import { photos } from '@/utils/images';

const ease = [0.2, 0.8, 0.2, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (i) => (reduce ? {} : {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.06 * i, ease },
  });
  // Photos wipe in from the bottom instead of just fading.
  const wipe = (delay) => (reduce ? {} : {
    initial: { clipPath: 'inset(100% 0% 0% 0%)' },
    animate: { clipPath: 'inset(0% 0% 0% 0%)' },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr,0.95fr] gap-14 lg:gap-16 items-center">
        <div>
          <motion.h1 {...rise(0)} className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.05] tracking-tight">
            Golden Valley’s family nail salon <span className="text-brand-deep whitespace-nowrap">since 2008.</span>
          </motion.h1>
          <motion.p {...rise(1)} className="mt-6 max-w-xl text-lg text-ink/75 leading-relaxed">
            Manicures, pedicures, full sets and waxing at 7752 Hwy 55. Book online in under a minute, or just walk in.
          </motion.p>

          <motion.div {...rise(2)} className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link href="/booking" className="btn btn-primary text-lg !px-8 !py-4">Book an appointment</Link>
            <a href="#services" className="btn btn-ghost text-lg !px-8 !py-4">See prices</a>
          </motion.div>

          <motion.div {...rise(3)} className="mt-7">
            <OpenStatus />
          </motion.div>
        </div>

        {/* Recent work first, with the storefront so people recognize the place. */}
        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none pb-8 pl-6 sm:pl-10">
          <motion.div {...wipe(0.1)} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift bg-brand-soft">
            <Image src={photos.hero} alt="Golden Nails storefront at 7752 Hwy 55 in Golden Valley" fill priority placeholder="blur"
              sizes="(max-width: 1024px) 85vw, 520px" className="object-cover" />
          </motion.div>
          <motion.div {...wipe(0.3)} className="absolute bottom-0 left-0 w-[44%] aspect-[3/4] overflow-hidden rounded-[1.5rem] border-[6px] border-cream bg-brand-soft">
            <Image src={photos.interior11} alt="Black French tip nails by our team" fill priority placeholder="blur"
              sizes="(max-width: 1024px) 40vw, 230px" className="object-cover rounded-[1.125rem]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
