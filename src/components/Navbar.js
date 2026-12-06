import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaPhoneAlt } from 'react-icons/fa';

const LINKS = [
  ['Home', '/'],
  ['Booking', '/booking'],
  ['About', '/about'],
  ['Location', '/location'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu after navigating, and stop the page scrolling behind it.
  useEffect(() => setIsOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || isOpen ? 'bg-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(22,20,18,.08)]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl md:text-[1.7rem] font-semibold tracking-tight text-ink">
            Golden <span className="text-brand-deep">Nails</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {LINKS.map(([label, href]) => {
              const active = pathname === href;
              return (
                <Link key={href} href={href}
                  className={`relative py-1 text-[15px] font-medium transition-colors ${active ? 'text-ink' : 'text-ink/60 hover:text-ink'}`}>
                  {label}
                  {active && <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded bg-brand" />}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a href="tel:+17637464049" aria-label="Call Golden Nails"
              className="hidden sm:inline-flex btn btn-ghost !py-2.5 !px-4 text-sm">
              <FaPhoneAlt className="text-brand-deep" /> (763) 746-4049
            </a>
            <Link href="/booking" className="btn btn-primary !py-2.5 !px-5 text-sm">Book now</Link>
            <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}
              className="lg:hidden ml-1 h-11 w-11 grid place-items-center rounded-full hover:bg-ink/5">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu: big, easy-to-hit links */}
      <div className={`lg:hidden fixed inset-0 z-40 bg-cream pt-24 px-6 transition-all duration-200 ${
        isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}>
        <div className="flex flex-col">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href}
              className={`py-4 border-b border-ink/10 font-display text-3xl ${pathname === href ? 'text-brand-deep' : 'text-ink'}`}>
              {label}
            </Link>
          ))}
        </div>
        <a href="tel:+17637464049" className="btn btn-ghost w-full mt-8"><FaPhoneAlt className="text-brand-deep" /> Call (763) 746-4049</a>
      </div>
    </>
  );
}
