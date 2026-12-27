import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { imageMetadata } from 'astro/assets/utils';
import { occasions } from '../data/occasions.mjs';
import { dateSeal, seasonAt, windowsFor } from '../src/lib/seasonal/calendar.mjs';
import { pageTreatment } from '../src/lib/seasonal/ornaments.mjs';

const on = day => seasonAt(new Date(day + 'T12:00:00+08:00')).id;

test('all 2027 windows open and close at Beijing midnight', () => {
  const ranges = [
    ['new-year', '2026-12-31', '2027-01-02'],
    ['spring', '2027-02-05', '2027-02-12'],
    ['lantern', '2027-02-19', '2027-02-20'],
    ['pi', '2027-03-14', '2027-03-14'],
    ['tsinghua', '2027-04-24', '2027-04-25'],
    ['light', '2027-05-15', '2027-05-17'],
    ['accessibility', '2027-05-20', '2027-05-20'],
    ['dragon-boat', '2027-06-08', '2027-06-10'],
    ['pride', '2027-06-26', '2027-06-30'],
    ['moon', '2027-07-20', '2027-07-20'],
    ['photography', '2027-08-19', '2027-08-19'],
    ['mid-autumn', '2027-09-13', '2027-09-16'],
    ['sight', '2027-10-13', '2027-10-15'],
    ['halloween', '2027-10-30', '2027-10-31'],
    ['science', '2027-11-10', '2027-11-10'],
    ['christmas', '2027-12-20', '2027-12-27'],
    ['new-year', '2027-12-31', '2028-01-02'],
  ];
  for (const [id, first, last] of ranges) {
    const start = Date.parse(first + 'T00:00:00+08:00');
    const end = Date.parse(last + 'T23:59:59.999+08:00');
    assert.equal(seasonAt(new Date(start - 1)).id, null, first);
    assert.equal(seasonAt(new Date(start)).id, id, first);
    assert.equal(seasonAt(new Date(end)).id, id, last);
    assert.equal(seasonAt(new Date(end + 1)).id, null, last);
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

test('every occasion appears each year through 2100 with deterministic overlaps', () => {
  const overlaps = new Set();
  for (let year = 2026; year <= 2100; year++) {
    const days = new Map();
    for (const { id, anchor, start, end } of windowsFor(year)) {
      assert.ok(start <= anchor && anchor < end);
      const date = new Date(anchor);
      if (id === 'tsinghua') {
        assert.equal(date.getUTCDay(), 0);
        assert.equal(date.getUTCMonth(), 3);
        assert.ok(date.getUTCDate() >= 24);
      }
      if (id === 'accessibility' || id === 'sight') {
        const first = id === 'accessibility' ? 15 : 8;
        assert.equal(date.getUTCDay(), 4);
        assert.ok(date.getUTCDate() >= first && date.getUTCDate() < first + 7);
      }
      for (let t = Date.parse(start); t < Date.parse(end); t += 86_400_000) {
        const day = new Date(t).toISOString().slice(0, 10);
        if (!day.startsWith(String(year))) continue;
        if (days.has(day)) overlaps.add(days.get(day) + ' before ' + id);
        else days.set(day, id);
      }
    }
    assert.deepEqual(new Set(days.values()), new Set(Object.keys(occasions)), String(year));
    for (const [day, id] of days) assert.equal(on(day), id, day);
  }
  assert.deepEqual(overlaps, new Set([
    'accessibility before light', 'dragon-boat before pride', 'mid-autumn before sight',
  ]));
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
      const { collection, src } = card.images[theme];
      assert.equal(collection, occasions[id][theme]);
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
