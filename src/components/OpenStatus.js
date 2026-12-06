import { useEffect, useState } from 'react';
import { openStatus } from '@/utils/hours';

// "Open now · until 8 PM" pill. Calculated in the browser so it is always current.
export default function OpenStatus({ className = '' }) {
  const [s, setS] = useState(null);
  useEffect(() => {
    setS(openStatus());
    const t = setInterval(() => setS(openStatus()), 60000);
    return () => clearInterval(t);
  }, []);
  if (!s) return <span className={`inline-block h-8 ${className}`} />;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white/80 border border-ink/10 px-3.5 py-1.5 text-sm font-medium ${className}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${s.open ? 'bg-emerald-500' : 'bg-ink/30'}`} />
      {s.label}
    </span>
  );
}
