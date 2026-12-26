import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { useData } from '../contexts/DataContext';
import { coverPhoto, formatDate, formatRange, newestFirst, photoRows, photoUrl, tripPhotos } from '../utils/trips';
import SEO from './SEO';
import TripPhoto from './TripPhoto';
import PhotoViewer from './PhotoViewer';

const BackLink = () => (
  <Link
    to="/blog"
    className="inline-flex items-center gap-2 py-2 text-sm font-medium text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors duration-300"
  >
    <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
    Tất cả chuyến đi
  </Link>
);

const PhotoRows = ({ tripId, photos, onOpen }) => (
  <div className="mt-8 space-y-2 md:space-y-3">
    {photoRows(photos).map((row) => {
      const rowRatio = row.reduce((sum, photo) => sum + photo.w / photo.h, 0);
      return (
        // A lone portrait would tower over the page, so narrow rows are capped and centred.
        <div key={row[0].file} className={`flex gap-2 md:gap-3 ${rowRatio < 1 ? 'max-w-md mx-auto' : ''}`}>
          {row.map((photo) => (
            <button
              key={photo.file}
              type="button"
              onClick={() => onOpen(photo)}
              aria-label={`Phóng to ảnh: ${photo.alt}`}
              // Equal heights: each photo takes width in proportion to its ratio.
              style={{ flex: `${photo.w / photo.h} 1 0%`, aspectRatio: `${photo.w} / ${photo.h}` }}
              className="group min-w-0 overflow-hidden rounded-lg bg-ink-200 dark:bg-ink-800 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink-950"
            >
              <TripPhoto
                tripId={tripId}
                photo={photo}
                sizes={`(min-width: 1024px) ${Math.round((928 * photo.w) / photo.h / rowRatio)}px, ${Math.round((100 * photo.w) / photo.h / rowRatio)}vw`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      );
    })}
  </div>
);

const TripDetails = () => {
  const { id } = useParams();
  const trips = newestFirst(useData().trips);
  const [openPhoto, setOpenPhoto] = useState(null);

  const position = trips.findIndex((item) => item.id === id);
  const trip = trips[position];

  if (!trip) {
    return (
      <section lang="vi" className="max-w-3xl mx-auto px-6 md:px-12 py-24 min-h-[60vh]">
        <SEO title="Không tìm thấy chuyến đi - Blog của Minh" url="/blog" />
        <h1 className="font-display text-3xl font-bold text-ink-900 dark:text-ink-50 mb-4">Không tìm thấy chuyến đi này</h1>
        <BackLink />
      </section>
    );
  }

  const newer = trips[position - 1];
  const older = trips[position + 1];
  const cover = coverPhoto(trip);
  const allPhotos = tripPhotos(trip);
  const place = [...new Set([trip.place, trip.country])].filter(Boolean).join(', ');

  return (
    <>
      <SEO
        title={`${trip.title} - Blog của Minh`}
        description={trip.intro}
        keywords={`${place}, du lịch, nhật ký du lịch`}
        image={photoUrl(trip.id, cover)}
        url={`/blog/${trip.id}`}
        type="article"
      />
      <article lang="vi" className="bg-ink-50 dark:bg-ink-950 transition-colors duration-500 pt-6 pb-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <BackLink />
          <TripPhoto
            tripId={trip.id}
            photo={cover}
            sizes="(min-width: 1024px) 928px, 100vw"
            priority
            className="mt-4 w-full aspect-[4/3] md:aspect-[2/1] object-cover rounded-2xl bg-ink-200 dark:bg-ink-800"
          />

          <header className="max-w-3xl mx-auto mt-10 mb-16">
            <p className="text-sm font-medium text-accent-700 dark:text-accent-400 mb-3">
              {formatRange(trip.start, trip.end)} · {place}
              {trip.companions && ` · cùng ${trip.companions}`}
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-ink-900 dark:text-ink-50 mb-6 tracking-tight leading-[1.2]">
              {trip.title}
            </h1>
            <p className="text-lg md:text-xl text-ink-700 dark:text-ink-300 leading-relaxed">{trip.intro}</p>
          </header>

          <div className="space-y-16">
            {trip.stops.map((stop) => (
              <section key={stop.title}>
                <div className="max-w-3xl mx-auto">
                  {stop.date && (
                    <p className="text-sm font-medium text-accent-700 dark:text-accent-400 mb-1">{formatDate(stop.date)}</p>
                  )}
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-900 dark:text-ink-100 mb-5 leading-snug">
                    {stop.title}
                  </h2>
                  {stop.text && (
                    <div className="space-y-5 text-ink-700 dark:text-ink-300 md:text-lg leading-relaxed">
                      {stop.text.trim().split(/\n\s*\n/).map((paragraph, idx) => (
                        <p key={idx} className="whitespace-pre-line">{paragraph}</p>
                      ))}
                    </div>
                  )}
                  {stop.video && (
                    <a
                      href={stop.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 font-medium text-accent-700 dark:text-accent-400 hover:underline"
                    >
                      Xem video
                      <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
                {stop.photos?.length > 0 && (
                  <PhotoRows tripId={trip.id} photos={stop.photos} onOpen={(photo) => setOpenPhoto(allPhotos.indexOf(photo))} />
                )}
              </section>
            ))}
          </div>

          {(older || newer) && (
            <nav aria-label="Chuyến đi khác" className="mt-20 pt-8 border-t border-ink-200 dark:border-ink-800 flex flex-col sm:flex-row justify-between gap-6">
              {older && (
                <Link to={`/blog/${older.id}`} className="group">
                  <span className="flex items-center gap-1 text-sm text-ink-500"><FiArrowLeft aria-hidden="true" /> Chuyến trước</span>
                  <span className="font-display font-semibold text-ink-900 dark:text-ink-100 group-hover:text-accent-500 transition-colors duration-300">{older.title}</span>
                </Link>
              )}
              {newer && (
                <Link to={`/blog/${newer.id}`} className="group sm:ml-auto sm:text-right">
                  <span className="flex items-center sm:justify-end gap-1 text-sm text-ink-500">Chuyến sau <FiArrowRight aria-hidden="true" /></span>
                  <span className="font-display font-semibold text-ink-900 dark:text-ink-100 group-hover:text-accent-500 transition-colors duration-300">{newer.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>

      {openPhoto !== null && (
        <PhotoViewer tripId={trip.id} photos={allPhotos} startIndex={openPhoto} onClose={() => setOpenPhoto(null)} />
      )}
    </>
  );
};

export default TripDetails;
