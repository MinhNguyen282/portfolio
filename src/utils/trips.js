// Dates are plain 'YYYY-MM-DD' strings and are split rather than passed to
// new Date(), which would read them as UTC and can shift them by a day.
const parts = (date) => date.split('-').map(Number);

export const formatDate = (date) => {
  const [y, m, d] = parts(date);
  return `${d} tháng ${m}, ${y}`;
};

export const formatRange = (start, end) => {
  if (!end || end === start) return formatDate(start);
  const [y1, m1, d1] = parts(start);
  const [y2, m2] = parts(end);
  if (y1 !== y2) return `${formatDate(start)} – ${formatDate(end)}`;
  if (m1 !== m2) return `${d1} tháng ${m1} – ${formatDate(end)}`;
  return `${d1} – ${formatDate(end)}`;
};

export const newestFirst = (trips) => [...trips].sort((a, b) => b.start.localeCompare(a.start));

export const tripPhotos = (trip) => trip.stops.flatMap((stop) => stop.photos || []);

export const coverPhoto = (trip) => tripPhotos(trip).find((photo) => photo.file === trip.cover);

// Longest side of each file written by scripts/trip-photos.py.
const PHOTO_SIZES = { sm: 900, lg: 2000 };

export const photoUrl = (tripId, photo, size = 'lg') => `/trips/${tripId}/${photo.file}-${size}.webp`;

export const photoSrcSet = (tripId, photo) => {
  const smallWidth = Math.round(photo.w * Math.min(1, PHOTO_SIZES.sm / Math.max(photo.w, photo.h)));
  return `${photoUrl(tripId, photo, 'sm')} ${smallWidth}w, ${photoUrl(tripId, photo)} ${photo.w}w`;
};

/**
 * Group photos into rows that fill the width without cropping: roughly two
 * landscapes, or a landscape and a portrait, or three portraits per row.
 */
export const photoRows = (photos) => {
  const rows = [];
  let row = [];
  let ratio = 0;
  photos.forEach((photo) => {
    row.push(photo);
    ratio += photo.w / photo.h;
    if (ratio >= 2.2) {
      rows.push(row);
      row = [];
      ratio = 0;
    }
  });
  if (row.length) rows.push(row);
  return rows;
};
