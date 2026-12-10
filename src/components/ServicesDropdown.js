import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { press } from '@/utils/press';
import { SERVICES as servicesData } from '@/utils/priceList';

// Category tabs with the first one open, so prices are visible right away.
export default function ServicesDropdown() {
  const categories = Object.keys(servicesData);
  const [selected, setSelected] = useState(categories[0]);
  const current = servicesData[selected];

  return (
    <div className="max-w-4xl mx-auto">
      <div role="tablist" aria-label="Service categories" className="flex gap-2 overflow-x-auto no-scrollbar pb-2 justify-start md:justify-center">
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={selected === c} {...press(() => setSelected(c))}
            className={`shrink-0 rounded-full border px-5 py-3 text-[15px] font-medium transition-colors ${
              selected === c ? 'bg-ink text-white border-ink' : 'bg-white text-ink/70 border-ink/10 hover:border-brand hover:text-ink'
            }`}>
            {c}
          </button>
        ))}
      </div>

      <div className="card mt-6 p-6 md:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={selected} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}>
            <h3 className="font-display text-2xl md:text-3xl font-semibold">{selected}</h3>
            <p className="mt-1 text-ink/75">{current.description}</p>

            <ul className="mt-6 divide-y divide-ink/10">
              {current.services.map((s) => (
                <li key={s.name} className="flex items-baseline gap-4 py-3.5">
                  <span className="text-[17px]">{s.name}</span>
                  <span aria-hidden className="flex-1 border-b border-dotted border-ink/20 translate-y-[-4px]" />
                  <span className="font-semibold tabular-nums">{s.price}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <p className="text-sm text-ink/70">A “+” means the final price depends on the service.</p>
              <Link href="/booking" className="btn btn-primary shrink-0">Book an appointment</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
