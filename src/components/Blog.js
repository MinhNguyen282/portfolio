import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkedAlt } from 'react-icons/fa';
import { useData } from '../contexts/DataContext';
import { coverPhoto, formatRange, newestFirst, photoUrl, tripPhotos } from '../utils/trips';
import SEO from './SEO';
import TripPhoto from './TripPhoto';

const Blog = () => {
  const trips = newestFirst(useData().trips);

  return (
    <>
      <SEO
        title="Những chuyến đi - Blog của Minh"
        description="Nhật ký du lịch của Nguyễn Hữu Hoàng Minh: hành trình, câu chuyện và ảnh chụp từ những chuyến đi."
        keywords="blog du lịch, nhật ký du lịch, trekking, nhiếp ảnh, Việt Nam"
        url="/blog"
        image={trips.length ? photoUrl(trips[0].id, coverPhoto(trips[0])) : undefined}
      />
      <section lang="vi" className="relative bg-ink-50 dark:bg-ink-950 min-h-screen overflow-hidden transition-colors duration-500">
        <div className="absolute inset-0 grid-bg opacity-30"></div>
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-24">
          <header className="mb-16 opacity-0 animate-fadeIn" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-accent-500 rounded-xl">
                <FaMapMarkedAlt className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <span className="text-xs uppercase tracking-ultra text-ink-500 font-medium">Blog</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink-900 dark:text-ink-50 mb-6 tracking-tight leading-[1.2]">
              Những <span className="gradient-text">chuyến đi</span>
            </h1>
            <p className="text-lg text-ink-600 dark:text-ink-400 max-w-xl leading-relaxed">
              Nơi mình giữ lại hành trình và kỉ niệm sau mỗi lần xách ba lô lên đường.
            </p>
          </header>

          <div className="space-y-16">
            {trips.map((trip, idx) => {
              const photoCount = tripPhotos(trip).length;
              return (
                <article
                  key={trip.id}
                  className="group relative opacity-0 animate-fadeIn"
                  style={{ animationDelay: `${0.2 + idx * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <div className="overflow-hidden rounded-2xl mb-6 bg-ink-200 dark:bg-ink-800">
                    <TripPhoto
                      tripId={trip.id}
                      photo={coverPhoto(trip)}
                      alt=""
                      sizes="(min-width: 1024px) 928px, 100vw"
                      priority={idx === 0}
                      className="w-full aspect-[4/3] md:aspect-[2/1] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-sm font-medium text-accent-700 dark:text-accent-400 mb-2">
                    {formatRange(trip.start, trip.end)} · {trip.country}
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3 leading-snug">
                    {/* The ::after layer makes the whole card clickable through one link. */}
                    <Link
                      to={`/blog/${trip.id}`}
                      className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent-500 focus-visible:after:ring-offset-8 dark:focus-visible:after:ring-offset-ink-950"
                    >
                      {trip.title}
                    </Link>
                  </h2>
                  <p className="text-ink-600 dark:text-ink-400 leading-relaxed max-w-3xl line-clamp-3">{trip.intro}</p>
                  {photoCount > 0 && <p className="mt-3 text-sm text-ink-500">{photoCount} ảnh</p>}
                </article>
              );
            })}
          </div>

          {trips.length === 0 && (
            <p className="text-center py-20 text-ink-500 text-lg">Bài đầu tiên sẽ xuất hiện ở đây.</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
