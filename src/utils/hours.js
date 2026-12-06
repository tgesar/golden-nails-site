// One place for the salon's hours. Index = JS getDay() (0 = Sunday).
// Keep in sync with the schema in pages/index.js and the contact page.
export const TZ = 'America/Chicago';

export const HOURS = [
  { day: 'Sunday', open: 12, close: 17 },
  { day: 'Monday', open: 10, close: 20 },
  { day: 'Tuesday', open: 10, close: 20 },
  { day: 'Wednesday', open: 10, close: 20 },
  { day: 'Thursday', open: 10, close: 20 },
  { day: 'Friday', open: 10, close: 20 },
  { day: 'Saturday', open: 9, close: 18 },
];

export const fmtHour = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'PM' : 'AM'}`;

// Current weekday index and hour in the salon's time zone (not the visitor's).
function nowInSalon() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, weekday: 'long', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const dayIdx = HOURS.findIndex((h) => h.day === get('weekday'));
  const hour = (Number(get('hour')) % 24) + Number(get('minute')) / 60;
  return { dayIdx, hour };
}

export function openStatus() {
  const { dayIdx, hour } = nowInSalon();
  const today = HOURS[dayIdx];
  if (hour >= today.open && hour < today.close) {
    return { dayIdx, open: true, label: `Open now · until ${fmtHour(today.close)}` };
  }
  if (hour < today.open) {
    return { dayIdx, open: false, label: `Closed · opens today at ${fmtHour(today.open)}` };
  }
  const tomorrow = HOURS[(dayIdx + 1) % 7];
  return { dayIdx, open: false, label: `Closed · opens tomorrow at ${fmtHour(tomorrow.open)}` };
}
