import React, { useLayoutEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { photoUrl } from '../utils/trips';

const buttonClass =
  'w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent-500 disabled:opacity-30 disabled:hover:bg-white/10 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400';

/**
 * Full-screen viewer. Photos sit in a scroll-snap strip so swiping works
 * natively on phones; <dialog> supplies Escape, focus trapping and focus return.
 */
const PhotoViewer = ({ tripId, photos, startIndex, onClose }) => {
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const [index, setIndex] = useState(startIndex);

  // Layout effect: its cleanup runs while the dialog is still in the page, so
  // close() can hand focus back to the photo that opened it.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const strip = stripRef.current;
    const { overflow } = document.body.style;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    strip.scrollLeft = startIndex * strip.clientWidth;
    return () => {
      document.body.style.overflow = overflow;
      dialog.close();
    };
  }, [startIndex]);

  const goTo = (next) => {
    if (next < 0 || next >= photos.length) return;
    const strip = stripRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    goTo(index + (event.key === 'ArrowLeft' ? -1 : 1));
  };

  const handleScroll = ({ currentTarget }) => {
    setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Xem ảnh"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 p-0 w-screen h-[100dvh] max-w-none max-h-none bg-ink-950 text-white"
    >
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <p className="text-sm text-ink-300 tabular-nums" aria-live="polite">
            {index + 1} / {photos.length}
          </p>
          <div className="flex gap-2">
            <button type="button" className={buttonClass} onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Ảnh trước">
              <FiChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button type="button" className={buttonClass} onClick={() => goTo(index + 1)} disabled={index === photos.length - 1} aria-label="Ảnh sau">
              <FiChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
            <button type="button" className={buttonClass} onClick={onClose} aria-label="Đóng">
              <FiX className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={stripRef} onScroll={handleScroll} className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory">
          {photos.map((photo) => (
            <figure key={photo.file} className="flex-none w-full h-full snap-center flex flex-col">
              <img
                src={photoUrl(tripId, photo)}
                alt={photo.alt}
                loading="lazy"
                className="flex-1 min-h-0 w-full object-contain"
              />
              <figcaption className="px-4 py-3 text-center text-sm text-ink-300">{photo.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </dialog>
  );
};

export default PhotoViewer;
