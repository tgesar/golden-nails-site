import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';
import SwapIcon from './SwapIcon';
import { press } from '@/utils/press';

// Desktop keeps the menu short: the logo goes home and the gold button books.
const DESKTOP_LINKS = [
  ['About', '/about'],
  ['Location', '/location'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
];
const MOBILE_LINKS = [['Home', '/'], ['Book an appointment', '/booking'], ...DESKTOP_LINKS];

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
      <nav className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        scrolled || isOpen ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(22,20,18,.08)]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-3">
          <Link href="/" className="font-display text-2xl md:text-[1.7rem] font-semibold tracking-tight text-ink">
            Golden Nails
          </Link>

          <div className="hidden lg:flex items-center gap-9">
            {DESKTOP_LINKS.map(([label, href]) => {
              const active = pathname === href;
              return (
                <Link key={href} href={href} aria-current={active ? 'page' : undefined}
                  className={`relative py-3 text-[15px] font-medium transition-colors ${active ? 'text-ink' : 'text-ink/70 hover:text-ink'}`}>
                  {label}
                  {active && <span className="absolute bottom-1.5 left-0 right-0 h-0.5 rounded bg-brand" />}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a href="tel:+17637464049" aria-label="Call Golden Nails at (763) 746-4049"
              className="hidden md:inline-flex btn btn-ghost !py-2.5 !px-4 text-sm tabular-nums">
              <FaPhoneAlt className="text-brand-deep" /> (763) 746-4049
            </a>
            <Link href="/booking" className="btn btn-primary !py-2.5 !px-5 text-[15px]">Book now</Link>
            <button {...press(() => setIsOpen((v) => !v))} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}
              className="lg:hidden h-11 w-11 grid place-items-center rounded-full text-xl hover:bg-ink/5">
              <SwapIcon name={isOpen ? 'close' : 'menu'}>{isOpen ? <FaTimes /> : <FaBars />}</SwapIcon>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu: big, easy-to-hit links */}
      <div className={`lg:hidden fixed inset-0 z-40 bg-cream pt-24 px-6 pb-8 overflow-y-auto transition-[opacity,transform,visibility] duration-200 ${
        isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}>
        <div className="flex flex-col">
          {MOBILE_LINKS.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
              className={`py-4 border-b border-ink/10 font-display text-3xl ${pathname === href ? 'text-brand-deep' : 'text-ink'}`}>
              {label}
            </Link>
          ))}
        </div>
        <a href="tel:+17637464049" className="btn btn-ghost w-full mt-8 tabular-nums"><FaPhoneAlt className="text-brand-deep" /> Call (763) 746-4049</a>
      </div>
    </>
  );
}
