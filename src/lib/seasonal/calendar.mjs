import { lunarDates } from './lunar.mjs';

const DAY = 86_400_000;
const iso = day => new Date(day).toISOString().slice(0, 10);
const weekday = day => new Date(day).getUTCDay();
const nextThursday = day => day + ((4 - weekday(day) + 7) % 7) * DAY;

// Count civil days with UTC arithmetic. Windows include start and exclude end.
// The first matching window wins. The anchor is the date printed on the card.
export function windowsFor(year) {
  const windows = [];
  const date = (month, day) => Date.UTC(year, month - 1, day);
  function add(id, anchor, before = 0, after = 0) {
    windows.push({
      id,
      anchor: iso(anchor),
      start: iso(anchor - before * DAY),
      end: iso(anchor + (after + 1) * DAY),
    });
  }

  // Outside the verified table, keep the solar occasions and omit lunar ones.
  const lunar = lunarDates[year];
  if (lunar) {
    const [spring, boat, autumn] = lunar.map(md => Date.parse(`${year}-${md}T00:00:00Z`));
    add('spring', spring, 1, 6);
    add('lantern', spring + 14 * DAY, 1);
    add('dragon-boat', boat, 1, 1);
    add('mid-autumn', autumn, 2, 1); // Can overlap the lead-in to World Sight Day.
  }

  // The window crosses December 31, so include both ends of this civil year.
  add('new-year', date(1, 1), 1, 1);
  add('new-year', Date.UTC(year + 1, 0, 1), 1, 1);
  add('pi', date(3, 14));
  const aprilEnd = date(4, 30);
  add('tsinghua', aprilEnd - weekday(aprilEnd) * DAY, 1);

  // The third Thursday takes its own day if it falls inside the Light window.
  add('accessibility', nextThursday(date(5, 15)));
  add('light', date(5, 16), 1, 1);
  add('pride', date(6, 26), 0, 4);
  add('moon', date(7, 20));
  add('photography', date(8, 19));
  add('sight', nextThursday(date(10, 8)), 1, 1);
  add('halloween', date(10, 31), 1);
  add('science', date(11, 10));
  add('christmas', date(12, 25), 5, 2);
  return windows;
}

const beijing = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

// Resolve at visit time, independently of the build host and visitor time zones.
export function seasonAt(now = new Date()) {
  const { year, month, day, hour, minute, second } = Object.fromEntries(
    beijing.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const today = `${year}-${month}-${day}`;
  const active = windowsFor(Number(year)).find(w => w.start <= today && today < w.end);
  const elapsed = (Number(hour) * 3600 + Number(minute) * 60 + Number(second)) * 1000;
  return {
    id: active?.id ?? null,
    anchor: active?.anchor ?? null,
    checkInMs: DAY - elapsed - now.getMilliseconds(),
  };
}

const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' });

export function dateSeal(anchor, monthOnly = false) {
  const month = monthName.format(new Date(anchor));
  const year = anchor.slice(0, 4);
  const day = String(Number(anchor.slice(8, 10)));
  if (monthOnly) {
    return { dateTime: anchor.slice(0, 7), top: month, bottom: year, label: `${month} ${year}` };
  }
  return { dateTime: anchor, top: day, bottom: month.slice(0, 3), label: `${day} ${month} ${year}` };
}
