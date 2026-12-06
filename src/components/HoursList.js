import { useEffect, useState } from 'react';
import { HOURS, fmtHour } from '@/utils/hours';
import { openStatus } from '@/utils/hours';

// Weekly hours with today's row highlighted (worked out in the browser).
export default function HoursList() {
  const [today, setToday] = useState(-1);
  useEffect(() => setToday(openStatus().dayIdx), []);
  const order = [1, 2, 3, 4, 5, 6, 0]; // Monday first
  return (
    <ul className="divide-y divide-ink/10">
      {order.map((i) => {
        const h = HOURS[i];
        const isToday = i === today;
        return (
          <li key={h.day} className={`flex justify-between py-3 px-3 -mx-3 rounded-xl ${isToday ? 'bg-brand-soft font-semibold' : ''}`}>
            <span>{h.day}{isToday && <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-brand-deep">Today</span>}</span>
            <span className="tabular-nums">{fmtHour(h.open)} – {fmtHour(h.close)}</span>
          </li>
        );
      })}
    </ul>
  );
}
