import fs from 'fs';
import path from 'path';
import { trips } from '../trips';
import { coverPhoto, formatRange, newestFirst, photoRows, photoSrcSet, photoUrl, tripPhotos } from '../../utils/trips';

const isDate = (value) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(`${value}T00:00:00Z`).toJSON()?.slice(0, 10) === value;

test('trip ids are unique', () => {
  const ids = trips.map((trip) => trip.id);
  expect(ids).toEqual([...new Set(ids)]);
});

describe.each(trips.map((trip) => [trip.id, trip]))('trip %s', (id, trip) => {
  test('has a URL-safe id, a title, an intro and at least one stop', () => {
    expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(trip.title).toBeTruthy();
    expect(trip.intro).toBeTruthy();
    expect(trip.stops.length).toBeGreaterThan(0);
  });

  test('has real dates in the right order', () => {
    const dates = [trip.start, trip.end, ...trip.stops.map((stop) => stop.date)].filter(Boolean);
    expect(dates.filter((date) => !isDate(date))).toEqual([]);
    expect(trip.start <= (trip.end || trip.start)).toBe(true);
  });

  test('has a cover that is one of its photos', () => {
    expect(coverPhoto(trip)).toBeDefined();
  });

  test('has every photo on disk, each with a description', () => {
    const photos = tripPhotos(trip);
    const missing = photos
      .flatMap((photo) => [photoUrl(id, photo, 'sm'), photoUrl(id, photo, 'lg')])
      .filter((url) => !fs.existsSync(path.join(process.cwd(), 'public', url)));
    expect(missing).toEqual([]);
    expect(photos.filter((photo) => !photo.alt).map((photo) => photo.file)).toEqual([]);
  });
});

test('formatRange shortens what the two dates share', () => {
  expect(formatRange('2026-11-23', '2026-11-24')).toBe('23 – 24 tháng 11, 2026');
  expect(formatRange('2026-11-30', '2026-12-02')).toBe('30 tháng 11 – 2 tháng 12, 2026');
  expect(formatRange('2026-12-30', '2027-01-02')).toBe('30 tháng 12, 2026 – 2 tháng 1, 2027');
  expect(formatRange('2026-11-23', '2026-11-23')).toBe('23 tháng 11, 2026');
  expect(formatRange('2026-11-23')).toBe('23 tháng 11, 2026');
});

test('newestFirst sorts by start date without changing the input', () => {
  const input = [{ start: '2026-01-01' }, { start: '2027-10-01' }];
  expect(newestFirst(input).map((trip) => trip.start)).toEqual(['2027-10-01', '2026-01-01']);
  expect(input[0].start).toBe('2026-01-01');
});

test('photoRows keeps every photo in order', () => {
  const landscape = { w: 3, h: 2 };
  const portrait = { w: 3, h: 4 };
  const rows = photoRows([landscape, landscape, landscape, portrait, portrait]);
  expect(rows).toEqual([[landscape, landscape], [landscape, portrait], [portrait]]);
  expect(photoRows([])).toEqual([]);
});

test('photoSrcSet gives the real width of the small portrait file', () => {
  expect(photoSrcSet('x', { file: 'a', w: 1500, h: 2000 })).toBe('/trips/x/a-sm.webp 675w, /trips/x/a-lg.webp 1500w');
});
