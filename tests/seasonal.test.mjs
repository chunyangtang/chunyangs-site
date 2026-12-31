import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { imageMetadata } from 'astro/assets/utils';
import { occasions } from '../data/occasions.mjs';
import { dateSeal, greetingOn, seasonAt, windowsFor } from '../src/lib/seasonal/calendar.mjs';
import { pageTreatment } from '../src/lib/seasonal/ornaments.mjs';
import { chineseDates } from '../src/lib/seasonal/lunar.mjs';

const on = day => seasonAt(new Date(day + 'T12:00:00+08:00')).id;

const DAY = 86_400_000;

test('all 37 occasions and ordinary days in 2027 change at Beijing midnight', () => {
  // Inclusive first and last dates, followed by the date on the seal.
  const calendar = [
    ['new-year', '01-01', '01-02', '01-01'],
    ['laba', '01-14', '01-15', '01-15'],
    ['african-culture', '01-24', '01-24', '01-24'],
    ['spring', '02-05', '02-13', '02-06'],
    ['lantern', '02-19', '02-20', '02-20'],
    ['jingzhe', '03-05', '03-06', '03-06'],
    ['women', '03-08', '03-08', '03-08'],
    ['eid-al-fitr', '03-10', '03-11', '03-10'],
    ['pi', '03-14', '03-14', '03-14'],
    ['nowruz', '03-20', '03-21', '03-21'],
    ['qingming', '04-04', '04-05', '04-05'],
    ['world-book', '04-22', '04-23', '04-23'],
    ['tsinghua', '04-24', '04-25', '04-25'],
    ['may-day', '05-01', '05-03', '05-01'],
    ['light', '05-15', '05-17', '05-16'],
    ['accessibility', '05-20', '05-20', '05-20'],
    ['running', '06-02', '06-02', '06-02'],
    ['dragon-boat', '06-08', '06-10', '06-09'],
    ['music', '06-20', '06-21', '06-21'],
    ['sao-joao', '06-24', '06-24', '06-24'],
    ['pride', '06-26', '06-30', '06-26'],
    ['tanabata', '07-06', '07-07', '07-07'],
    ['moon', '07-19', '07-20', '07-20'],
    ['friendship', '07-29', '07-30', '07-30'],
    ['qixi', '08-06', '08-08', '08-08'],
    ['photography', '08-18', '08-20', '08-19'],
    ['white-dew', '09-07', '09-08', '09-08'],
    ['mid-autumn', '09-13', '09-16', '09-15'],
    ['sign-languages', '09-23', '09-23', '09-23'],
    ['chongyang', '10-07', '10-08', '10-08'],
    ['sight', '10-13', '10-15', '10-14'],
    ['halloween', '10-30', '10-31', '10-31'],
    ['dia-de-muertos', '11-01', '11-02', '11-02'],
    ['science', '11-10', '11-10', '11-10'],
    ['light-snow', '11-22', '11-23', '11-22'],
    ['mountain', '12-10', '12-11', '12-11'],
    ['christmas', '12-20', '12-27', '12-25'],
    ['new-year', '12-31', '12-31', '2028-01-01'],
  ];
  const midnight = md => Date.parse('2027-' + md + 'T00:00:00+08:00');
  const days = new Map();
  for (const [id, first, last, seal] of calendar) {
    const anchor = seal.length === 5 ? '2027-' + seal : seal;
    for (let t = midnight(first); t <= midnight(last); t += DAY) {
      assert.ok(!days.has(t), id);
      days.set(t, { id, anchor });
    }
  }
  assert.equal(days.size, 91);
  assert.deepEqual(new Set(calendar.map(row => row[0])), new Set(Object.keys(occasions)));
  for (let t = midnight('01-01'); t <= midnight('12-31'); t += DAY) {
    const expected = days.get(t) ?? { id: null, anchor: null };
    assert.deepEqual(seasonAt(new Date(t)), { ...expected, checkInMs: DAY });
    assert.deepEqual(seasonAt(new Date(t + DAY - 1)), { ...expected, checkInMs: 1 });
  }
});

test('the displayed date is the anchor, including across the year boundary', () => {
  assert.deepEqual(seasonAt(new Date('2026-12-30T15:59:59.999Z')),
    { id: null, anchor: null, checkInMs: 1 });
  assert.deepEqual(seasonAt(new Date('2026-12-30T08:00:00-08:00')),
    { id: 'new-year', anchor: '2027-01-01', checkInMs: 86_400_000 });
  assert.deepEqual(dateSeal('2027-01-01'),
    { dateTime: '2027-01-01', top: '1', bottom: 'Jan', label: '1 January 2027' });
  assert.deepEqual(dateSeal('2027-06-26', occasions.pride.monthOnly),
    { dateTime: '2027-06', top: 'June', bottom: '2027', label: 'June 2027' });
});

test('skip leap-month repeats and keep solar dates beyond the lunar table', () => {
  assert.equal(on('2028-05-28'), 'dragon-boat');
  assert.equal(on('2028-06-27'), 'pride'); // Intercalary fifth month.
  assert.equal(on('2028-10-03'), 'mid-autumn');
  assert.equal(on('2030-02-01'), null);
  assert.equal(on('2030-02-02'), 'spring');
  assert.equal(on('2030-02-17'), 'lantern');
  assert.equal(on('2101-02-01'), null);
  assert.equal(on('2101-03-14'), 'pi');
});

test('Laba follows the regular twelfth month even across civil years', () => {
  assert.equal(on('2041-01-10'), 'laba');
  assert.equal(on('2041-12-30'), 'laba');
  assert.ok(!windowsFor(2042).some(w => w.id === 'laba'));
  assert.equal(on('2030-12-31'), 'laba'); // Laba and New Year share January 1.
  assert.equal(on('2031-01-01'), 'new-year');
});

test('Eid al-Fitr appears only on March 10–11, 2027 in Beijing', () => {
  assert.equal(on('2026-03-21'), 'nowruz');
  assert.equal(on('2027-03-09'), null);
  assert.equal(on('2027-03-10'), 'eid-al-fitr');
  assert.equal(on('2027-03-11'), 'eid-al-fitr');
  assert.equal(on('2027-03-12'), null);
  for (let year = 2026; year <= 2101; year++) {
    const dates = windowsFor(year).filter(w => w.id === 'eid-al-fitr');
    assert.equal(dates.length, year === 2027 ? 1 : 0, String(year));
  }
});

test('shared dates keep both greetings within their own windows', () => {
  assert.equal(on('2029-05-16'), 'light');
  assert.equal(on('2029-05-17'), 'accessibility');
  assert.equal(on('2030-05-15'), 'light');
  assert.equal(on('2030-05-16'), 'accessibility');
  assert.equal(on('2030-05-17'), 'light');
  assert.equal(on('2031-01-24'), 'african-culture');
  assert.equal(on('2031-06-23'), 'sao-joao');
  assert.equal(on('2031-06-24'), 'dragon-boat');
  assert.equal(on('2034-03-04'), 'jingzhe');
  assert.equal(on('2034-03-05'), 'lantern');
  assert.equal(on('2034-08-19'), 'photography');
  assert.equal(on('2034-08-20'), 'qixi');
  assert.equal(on('2058-06-26'), 'dragon-boat');
  assert.equal(on('2058-06-27'), 'pride');
});

test('overlaps through 2100 are independent of registration order', () => {
  let overlaps = 0, sameDate = 0;
  for (let year = 2027; year <= 2100; year++) {
    const windows = windowsFor(year);
    const reverse = [...windows].reverse();
    for (let time = Date.UTC(year, 0, 1); time < Date.UTC(year + 1, 0, 1); time += DAY) {
      const day = new Date(time).toISOString().slice(0, 10);
      const matches = windows.filter(w => w.start <= day && day < w.end);
      if (matches.length < 2) continue;
      overlaps++;
      assert.equal(matches.length, 2, `Review a new three-way overlap on ${day}`);
      const selected = greetingOn(windows, day);
      assert.deepEqual(selected, greetingOn(reverse, day), day);
      const exact = matches.filter(w => w.anchor === day && w.id !== 'pride');
      if (exact.length === 1) assert.equal(selected.id, exact[0].id, day);
      if (exact.length === 2) sameDate++;
      const onlyDay = matches.find(w => Date.parse(w.end) - Date.parse(w.start) === DAY);
      if (onlyDay) assert.equal(selected.id, onlyDay.id, day);
    }
  }
  assert.deepEqual({ overlaps, sameDate }, { overlaps: 190, sameDate: 40 });
});

test('every scheduled occasion has a visible day through 2100, even when dates overlap', () => {
  for (let year = 2026; year <= 2100; year++) {
    const windows = windowsFor(year);
    const expected = new Set(Object.keys(occasions));
    if (!chineseDates[year].laba.length) expected.delete('laba');
    if (year !== 2027) expected.delete('eid-al-fitr');
    const anchored = windows.filter(w => w.anchor.startsWith(String(year)));
    assert.deepEqual(new Set(anchored.map(w => w.id)), expected, String(year));
    for (const { id, anchor, start, end } of anchored) {
      assert.ok(occasions[id] && start <= anchor && anchor < end, id);
      const date = new Date(anchor);
      if (id === 'tsinghua') {
        assert.equal(date.getUTCDay(), 0);
        assert.equal(date.getUTCMonth(), 3);
        assert.ok(date.getUTCDate() >= 24);
      }
      if (id === 'running' || id === 'accessibility' || id === 'sight') {
        const first = { running: 1, accessibility: 15, sight: 8 }[id];
        assert.equal(date.getUTCDay(), id === 'running' ? 3 : 4);
        assert.ok(date.getUTCDate() >= first && date.getUTCDate() < first + 7);
      }
      let visible = false;
      for (let t = Date.parse(start); t < Date.parse(end); t += DAY) {
        const actual = seasonAt(new Date(t));
        if (actual.id === id && actual.anchor === anchor) visible = true;
      }
      assert.ok(visible, `${id} on ${anchor} is completely hidden`);
    }
  }
});

test('only the homepage includes the greeting and its illustration starts unloaded', () => {
  const dist = new URL('../dist/', import.meta.url);
  for (const file of readdirSync(dist, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const html = readFileSync(new URL(file.replaceAll('\\', '/'), dist), 'utf8');
    if (file === 'index.html') {
      assert.match(html, /<seasonal-greeting\b[^>]*\shidden\b/);
      assert.doesNotMatch(html.match(/<img [^>]*class="season-art"[^>]*>/)[0], /\ssrc=/);
    } else {
      assert.doesNotMatch(html, /<seasonal-greeting\b/, file);
    }
  }
});

test('both themes ship the selected 3:2 WebPs, readable copy and complete ornaments', async () => {
  const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  const data = html.match(/<seasonal-greeting\b[^>]*data-cards="([^"]+)"/)[1];
  const cards = JSON.parse(data.replaceAll('&#34;', '"').replaceAll('&amp;', '&'));
  assert.deepEqual(Object.keys(cards), Object.keys(occasions));
  for (const [id, card] of Object.entries(cards)) {
    assert.ok(card.name && card.text);
    for (const theme of ['light', 'dark']) {
      const { collection, src, alt } = card.images[theme];
      assert.ok(alt.trim() && alt !== card.text, id);
      assert.deepEqual({ collection, alt }, occasions[id][theme]);
      const path = fileURLToPath(new URL(`../src/assets/seasonal/${collection}/${id}.webp`, import.meta.url));
      const art = readFileSync(path);
      const { width, height, format } = await imageMetadata(art, path);
      assert.deepEqual([width, height, format], [960, 640, 'webp'], path);
      assert.ok(readFileSync(new URL('../dist' + src, import.meta.url)).equals(art), src);
      const treatment = pageTreatment(id, theme);
      for (const key of ['emblem', 'sky', 'shore', 'ribbon']) {
        assert.match(treatment[key], /^url\("data:image\/svg\+xml,/);
        assert.doesNotMatch(treatment[key], /undefined|NaN/);
      }
    }
  }
});
