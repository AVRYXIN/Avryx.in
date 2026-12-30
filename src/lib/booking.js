// When people can book a meeting. Edit this to change the calendar on /book.
export const BOOKING = {
  days: [1, 2, 3, 4, 5],   // 0 Sunday … 6 Saturday
  start: '10:00',          // first slot, in your time zone
  end: '18:00',            // the last meeting finishes by this time
  minutes: 30,             // length of one meeting
  noticeHours: 4,          // earliest bookable slot from now
  daysAhead: 60,           // how far ahead people can book
  closed: [],              // days off, e.g. ['2027-01-26', '2027-08-15']
  zone: 'Asia/Kolkata',    // your time zone, and its fixed offset from UTC in minutes
  zoneLabel: 'IST',
  utcOffset: 330,
};

const DAY = 86_400_000;
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

// Bookable start times (Date objects) on one calendar day, as the visitor's own clock sees that day.
// Hours are set in our zone, so a visitor abroad may see them fall on the day before or after.
export function slotsOn(day, now) {
  const { days, start, end, minutes, noticeHours, daysAhead, closed, utcOffset } = BOOKING;
  const from = now.getTime() + noticeHours * 3_600_000;
  const until = now.getTime() + daysAhead * DAY;
  const out = [];
  for (const shift of [-1, 0, 1]) {
    const ours = new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate() + shift));
    if (!days.includes(ours.getUTCDay()) || closed.includes(ours.toISOString().slice(0, 10))) continue;
    for (let m = mins(start); m + minutes <= mins(end); m += minutes) {
      const slot = new Date(ours.getTime() + (m - utcOffset) * 60_000);
      if (slot >= from && slot <= until && slot.toDateString() === day.toDateString()) out.push(slot);
    }
  }
  return out;
}
