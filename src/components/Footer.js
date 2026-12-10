import Link from 'next/link';
import { FaFacebookF, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { HOURS, fmtHour } from '@/utils/hours';

// Mon–Fri share hours, so show them as one line.
const weekdays = HOURS[1];
const rows = [
  [`Mon – Fri`, `${fmtHour(weekdays.open)} – ${fmtHour(weekdays.close)}`],
  [`Saturday`, `${fmtHour(HOURS[6].open)} – ${fmtHour(HOURS[6].close)}`],
  [`Sunday`, `${fmtHour(HOURS[0].open)} – ${fmtHour(HOURS[0].close)}`],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl text-white">Golden Nails</p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Family-owned nail salon serving Golden Valley since 2008. Walk-ins welcome.
          </p>
          <a href="https://www.facebook.com/golden.nails.96" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
            className="mt-4 inline-grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink transition">
            <FaFacebookF />
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-3">Explore</p>
          <ul className="text-sm">
            {[['Book an appointment', '/booking'], ['About us', '/about'], ['Location', '/location'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([l, h]) => (
              <li key={h}><Link href={h} className="inline-block py-1.5 hover:text-brand transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-3">Hours</p>
          <ul className="space-y-2 text-sm">
            {rows.map(([d, t]) => (
              <li key={d} className="flex justify-between gap-4 max-w-[220px] tabular-nums"><span>{d}</span><span className="text-white/75">{t}</span></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-3">Visit us</p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><FaMapMarkerAlt className="mt-1 text-brand shrink-0" /> 7752 Hwy 55, Golden Valley, MN 55427</li>
            <li className="flex gap-3"><FaPhoneAlt className="mt-1 text-brand shrink-0" /> <a href="tel:+17637464049" className="tabular-nums hover:text-brand">(763) 746-4049</a></li>
            <li className="flex gap-3"><FaEnvelope className="mt-1 text-brand shrink-0" /> <a href="mailto:goldennailsgv@gmail.com" className="hover:text-brand break-all">goldennailsgv@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between gap-1 text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} Golden Nails Golden Valley. All rights reserved.</p>
          <p>Website built and maintained with 💅 by Tundra Webworks</p>
        </div>
      </div>
    </footer>
  );
}
