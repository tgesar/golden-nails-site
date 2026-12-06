// src/components/BookingFormCompact.js
import React, { useEffect, useMemo, useState } from 'react';

/* ---------- Helpers ---------- */
// Return YYYY-MM-DD for a given ISO time in a specific time zone
function ymdInTZ(iso, tz = 'America/Chicago') {
  // en-CA gives ISO-like YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date(iso));
}

// Group slots by LOCAL date (America/Chicago), not UTC
function groupByDate(slots = []) {
  return slots.reduce((acc, s) => {
    const key = ymdInTZ(s.start, 'America/Chicago'); // e.g. "2025-08-08"
    (acc[key] ||= []).push(s);
    return acc;
  }, {});
}


// ✅ Format a YYYY-MM-DD as a LOCAL date (no UTC shift)
function fmtDateLabelLocal(ymd) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  const local = new Date(y, (m || 1) - 1, d || 1); // local midnight
  return local.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function fmtTime(iso) {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Chicago',
  });
}

/* ---------- Services (categories + items) ---------- */
const servicesData = {
  'Manicure/Pedicure': [
    { name: 'Basic Manicure', price: '$32' },
    { name: 'Basic Manicure Gel', price: '$42' },
    { name: 'Express Pedicure Gel', price: '$50' },
  ],
  Waxing: [
    { name: 'Eyebrows', price: '$15+' },
      { name: 'Eyebrow and Lip', price: '$25+' },
      { name: 'Chin', price: '$15+' },
      { name: 'Underarms', price: '$30+' },
      { name: 'Face Wax', price: '$40+' },
  ],
  'Add-Ons': [
    { name: 'Color (Dip Powder)', price: '$50+' },
      { name: 'French (Dip Powder)', price: '$55+' },
      { name: 'Gel Nail Polish Change', price: '$25+' },
      { name: 'Gel Toe Polish Change', price: '$35+' },
      { name: 'Regular Nail Polish Change', price: '$15+' },
      { name: 'Regular Toe Polish Change', price: '$20+' },
      { name: 'Nail Repair', price: '$5+' },
      { name: 'Nail Design', price: '$5+' },
      { name: 'Callus Removal', price: '$5' },
      { name: 'Nail Removal', price: '$20+' },
  ],
  'Full Set': [
    { name: 'Gel Powder', price: '$50' },
      { name: 'Ombre', price: '$70' },
      { name: 'Liquid Gel', price: '$55' },
      { name: 'Pink & White Powder', price: '$70' },
      { name: 'Pink & White Liquid', price: '$80' },
      { name: 'Overlay Gel Powder', price: '$45' },
  ],
  'Fill In': [
    { name: 'Gel Powder', price: '$40' },
      { name: 'Liquid Gel', price: '$45' },
      { name: 'Pink & White Powder', price: '$60' },
      { name: 'Ombre', price: '$60' },
      { name: 'Pink & White Liquid', price: '$75' },
  ],
};
const serviceCategories = Object.keys(servicesData);

/* ---------- Component ---------- */
export default function BookingFormCompact() {
  const [loading, setLoading] = useState(true);
  const [slots, setSlots] = useState([]);
  const [error, setError] = useState('');
  const [booked, setBooked] = useState(null); // details of the confirmed booking
  const [submitting, setSubmitting] = useState(false);

  // date & time
  const [date, setDate] = useState('');       // YYYY-MM-DD
  const [time, setTime] = useState(null);     // selected slot object

  // contact
  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [email,     setEmail]     = useState('');
  const [phone,     setPhone]     = useState('');

  // service via pills
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0]);
  const [service, setService] = useState(''); // selected service name

  // Load availability
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError('');
        const res = await fetch('/api/freeBusy');
        const data = await res.json();
        const available = Array.isArray(data.available) ? data.available : [];
        setSlots(available);

        // Pick first available date by default
        const byDate = groupByDate(available);
        const first = Object.keys(byDate)[0];
        if (first) setDate(first);
      } catch (e) {
        console.error(e);
        setError('Failed to load availability.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const byDate = useMemo(() => groupByDate(slots), [slots]);
  const timesForDate = useMemo(() => (date ? (byDate[date] || []) : []), [byDate, date]);

  // Form submit
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!firstName || !lastName || !email || !phone || !service || !time) {
      setError('Please complete all fields and choose a time.');
      return;
    }

    setSubmitting(true);
    const startDateTime = time.start;
    const endDateTime =
      time.end || new Date(new Date(time.start).getTime() + 30 * 60000).toISOString();

    try {
      const res = await fetch('/api/createEvent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          service,
          timeSlot: startDateTime,
          startDateTime,
          endDateTime,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Booking failed');

      setBooked({ service, when: `${fmtDateLabelLocal(date)} at ${fmtTime(time.start)}`, email });
      setFirstName(''); setLastName(''); setEmail(''); setPhone('');
      setService(''); setTime(null);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Booking failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (booked)
    return (
      <div className="text-center py-8">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-700 text-4xl animate-[pop_.5s_ease-out]">✓</div>
        <h2 className="font-display text-3xl font-semibold mt-6">You're booked!</h2>
        <p className="mt-3 text-lg text-ink/70">{booked.service}<br /><strong className="text-ink">{booked.when}</strong></p>
        <p className="mt-4 text-ink/55">A confirmation and calendar invite will be sent to {booked.email}.</p>
        <button type="button" onClick={() => setBooked(null)} className="btn btn-ghost mt-8">Book another appointment</button>
      </div>
    );

  const Step = ({ n, children }) => (
    <p className="flex items-center gap-3 text-lg font-semibold mb-3">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white text-sm">{n}</span>{children}
    </p>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      {/* 1) Service selection (pills) */}
      <div>
        <Step n="1">Choose a service</Step>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {serviceCategories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => { setActiveCategory(cat); setService(''); }}
                className={`whitespace-nowrap rounded-full border px-5 py-3 text-[15px] font-medium transition active:scale-[.97] ${
                  active
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-ink/70 border-ink/10 hover:border-brand hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {servicesData[activeCategory].map((item, i) => {
            const active = service === item.name;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setService(item.name)}
                aria-pressed={active}
                className={`text-left rounded-2xl border px-4 py-3.5 min-h-[64px] transition active:scale-[.98] ${
                  active
                    ? 'bg-brand-soft border-brand ring-2 ring-brand/40'
                    : 'bg-white border-ink/10 hover:border-brand'
                }`}
              >
                <div className="flex justify-between gap-3">
                  <span className="font-medium">{item.name}</span>
                  <span className="font-semibold tabular-nums">{item.price}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2) Date */}
      <div>
        <Step n="2">Pick a date</Step>
        <input
          type="date"
          className="field"
          value={date}
          onChange={(e) => { setDate(e.target.value); setTime(null); }}
          min={Object.keys(byDate)[0] || undefined}
          max={Object.keys(byDate).slice(-1)[0] || undefined}
        />
        {date && (
          <div className="mt-2 text-sm text-ink/60">
            Showing times for {fmtDateLabelLocal(date)}
          </div>
        )}
      </div>

      {/* 3) Time buttons */}
      <div>
        <Step n="3">Pick a time</Step>
        {loading && <div className="text-ink/55">Loading availability…</div>}
        {!loading && date && (timesForDate?.length ?? 0) === 0 && (
          <div className="text-ink/55">No times available for this date. Try another day.</div>
        )}
        <div className="flex flex-wrap gap-2">
          {(timesForDate || []).map((slot, i) => {
            const active = time?.start === slot.start;
            return (
              <button
                type="button"
                key={i}
                onClick={() => setTime(slot)}
                aria-pressed={active}
                className={`rounded-xl border px-4 py-3 min-w-[92px] text-[15px] font-medium transition active:scale-[.97] ${
                  active
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-ink border-ink/10 hover:border-brand'
                }`}
              >
                {fmtTime(slot.start)}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4) Contact info */}
      <div>
        <Step n="4">Your details</Step>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block"><span className="block text-sm font-semibold mb-1.5">First name</span>
            <input className="field" value={firstName} onChange={e=>setFirstName(e.target.value)} autoComplete="given-name" /></label>
          <label className="block"><span className="block text-sm font-semibold mb-1.5">Last name</span>
            <input className="field" value={lastName} onChange={e=>setLastName(e.target.value)} autoComplete="family-name" /></label>
          <label className="block"><span className="block text-sm font-semibold mb-1.5">Email</span>
            <input type="email" className="field" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" /></label>
          <label className="block"><span className="block text-sm font-semibold mb-1.5">Phone</span>
            <input type="tel" className="field" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" /></label>
        </div>
      </div>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 text-sm">{error}</div>}

      <button
        type="submit"
        className="btn btn-primary w-full !py-4 text-lg"
        disabled={loading || submitting}
      >
        {submitting ? 'Booking…' : loading ? 'Loading…' : 'Book appointment'}
      </button>
    </form>
  );
}
