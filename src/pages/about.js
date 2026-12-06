import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import PageHeader from '@/components/PageHeader';
import Seo from '@/components/Seo';

export default function About() {
  return (
    <>
      <Seo title="About Us | Golden Nails Golden Valley" description="Golden Nails is a family-owned nail salon serving Golden Valley, MN since 2008. Meet our team and see what makes us different." path="/about" />
      <section className="pt-28 md:pt-36 pb-10 px-5 sm:px-8">
        <PageHeader eyebrow="Our story" title="A family salon, since 2008">
          Proudly serving the Golden Valley community.
        </PageHeader>

        <div className="max-w-6xl mx-auto mt-14 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="space-y-5 text-lg text-ink/75 leading-relaxed">
              <p>
                Welcome to <strong className="text-ink">Golden Nails</strong> — a proud, local, family-owned nail salon
                serving the Golden Valley community since 2008!
              </p>
              <p>
                Our mission is simple: to make every guest feel relaxed, pampered, and beautiful. We
                believe in the power of quality work, friendly service, and a warm, welcoming
                atmosphere where you can truly unwind.
              </p>
              <p>
                As a tight-knit team, we treat our clients like family. Whether you’re coming in for a
                quick touch-up or treating yourself to a full-service spa day, we’re here to make your
                experience special.
              </p>
              <p>
                Thank you for supporting small businesses like ours. We can't wait to welcome you in!
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
              {[['2008', 'Serving since'], ['Family', 'Owned'], ['Walk-ins', 'Welcome']].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-white border border-ink/5 shadow-soft p-4 text-center">
                  <p className="font-display text-xl font-semibold">{a}</p>
                  <p className="text-xs text-ink/55 mt-0.5">{b}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn btn-primary">Book an appointment</Link>
              <Link href="/contact" className="btn btn-ghost">Contact us</Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] bg-brand/25" />
              <Image
                src="/images/staff.jpg"
                alt="The Golden Nails team"
                width={1000}
                height={750}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="relative rounded-[2rem] shadow-lift object-cover w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
