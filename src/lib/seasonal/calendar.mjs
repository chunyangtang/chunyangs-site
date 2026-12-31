import { chineseDates } from './lunar.mjs';

const DAY = 86_400_000;
const iso = day => new Date(day).toISOString().slice(0, 10);
const weekday = day => new Date(day).getUTCDay();
const nextWeekday = (day, target) => day + ((target - weekday(day) + 7) % 7) * DAY;

// Civil dates use UTC arithmetic. The end is exclusive. The anchor is the
// date on the seal, which can differ from the day the artwork first appears.
export function windowsFor(year) {
  const windows = [];
  const date = (month, day) => Date.UTC(year, month - 1, day);
  const fromTable = md => Date.parse(`${year}-${md}T00:00:00Z`);
  function add(id, anchor, before = 0, after = 0) {
    windows.push({
      id,
      anchor: iso(anchor),
      start: iso(anchor - before * DAY),
      end: iso(anchor + (after + 1) * DAY),
    });
  }

  // Single-day observances have no alternative date.
  add('african-culture', date(1, 24));
  add('women', date(3, 8));
  add('pi', date(3, 14));
  add('accessibility', nextWeekday(date(5, 15), 4)); // Third Thursday
  add('running', nextWeekday(date(6, 1), 3)); // First Wednesday
  add('sign-languages', date(9, 23));
  add('science', date(11, 10));

  // Include both ends of this civil year and the eve of a Jan 1 Laba.
  add('new-year', date(1, 1), 1, 1);
  add('new-year', date(13, 1), 1, 1);
  const chinese = chineseDates[year];
  if (chinese) {
    const spring = fromTable(chinese.spring);
    add('spring', spring, 1, 7);
    add('lantern', spring + 14 * DAY, 1);
    add('dragon-boat', fromTable(chinese.boat), 1, 1);
    add('qixi', fromTable(chinese.qixi), 2);
    add('mid-autumn', fromTable(chinese.autumn), 2, 1);
    add('chongyang', fromTable(chinese.chongyang), 1);
    for (const day of chinese.laba) add('laba', fromTable(day), 1);
    add('jingzhe', fromTable(chinese.jingzhe), 1);
    add('qingming', fromTable(chinese.qingming), 1);
    add('white-dew', fromTable(chinese.whiteDew), 1);
    add('light-snow', fromTable(chinese.lightSnow), 0, 1);
  }
  if (chineseDates[year + 1]?.laba.includes('01-01')) add('laba', date(13, 1), 1);

  // A one-time greeting for Singapore's Hari Raya Puasa in 2027.
  // https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027
  if (year === 2027) add('eid-al-fitr', date(3, 10), 0, 1);
  add('nowruz', date(3, 21), 1);
  add('world-book', date(4, 23), 1);
  const aprilEnd = date(4, 30);
  add('tsinghua', aprilEnd - weekday(aprilEnd) * DAY, 1); // Last Sunday
  add('may-day', date(5, 1), 0, 2);
  add('light', date(5, 16), 1, 1);
  add('music', date(6, 21), 1);
  // São João also has a traditional eve. Use it when Dragon Boat takes June 24.
  add('sao-joao', date(6, 24), chinese?.boat === '06-24' ? 1 : 0);
  add('pride', date(6, 26), 0, 4);
  add('tanabata', date(7, 7), 1);
  add('moon', date(7, 20), 1);
  add('friendship', date(7, 30), 1);
  add('photography', date(8, 19), 1, 1);
  add('sight', nextWeekday(date(10, 8), 4), 1, 1); // Second Thursday
  add('halloween', date(10, 31), 1);
  add('dia-de-muertos', date(11, 2), 1);
  add('mountain', date(12, 11), 1);
  add('christmas', date(12, 25), 5, 2);
  return windows;
}

// When two multi-day greetings share a seal date, the first keeps that
// date. The second still gets an adjacent day in its own display window.
// These are pairwise choices, independent of the order in windowsFor().
const sharedDates = [
  ['new-year', 'laba'],
  ['lantern', 'jingzhe'],
  ['dragon-boat', 'sao-joao'],
  ['dragon-boat', 'music'],
  ['qixi', 'photography'],
  ['mid-autumn', 'white-dew'],
  ['chongyang', 'sight'],
  ['chongyang', 'halloween'],
];

function onSharedDate(a, b) {
  const singleA = Date.parse(a.end) - Date.parse(a.start) === DAY;
  const singleB = Date.parse(b.end) - Date.parse(b.start) === DAY;
  if (singleA !== singleB) return singleA ? a : b;
  const pair = sharedDates.find(ids => ids.includes(a.id) && ids.includes(b.id));
  if (pair) return pair[0] === a.id ? a : b;
  // Stable fallback for new pairs until an editorial choice is made.
  return a.id < b.id ? a : b;
}

export function greetingOn(windows, today) {
  const matches = windows.filter(w => w.start <= today && today < w.end);
  if (matches.length < 2) return matches[0];

  // A dated event takes precedence over a month-wide observance.
  const dated = matches.filter(w => w.id !== 'pride');
  const exact = dated.filter(w => w.anchor === today);
  if (exact.length) return exact.reduce(onSharedDate);

  return dated.reduce((a, b) => {
    if (a.end !== b.end) return a.end < b.end ? a : b;
    if (a.anchor !== b.anchor) return a.anchor < b.anchor ? a : b;
    // Identical windows share the eve and the day, e.g. Lantern and Jingzhe.
    return onSharedDate(a, b) === a ? b : a;
  });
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
  const active = greetingOn(windowsFor(Number(year)), today);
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
