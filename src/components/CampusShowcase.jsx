import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ExpandIcon, ChevronLeftIcon, ChevronRightIcon } from './icons';

function PhotoLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const handlePrev = useCallback(() => {
    onChangeIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    onChangeIndex((prev) => (prev + 1) % items.length);
  }, [items.length, onChangeIndex]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (items.length > 1) {
        if (e.key === 'ArrowLeft') handlePrev();
        if (e.key === 'ArrowRight') handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, handlePrev, handleNext, items.length]);

  const item = items[activeIndex];
  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            {item.tag && (
              <span className="shrink-0 rounded-full bg-cc-primary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                {item.tag}
              </span>
            )}
            <h3 className="truncate text-base font-bold text-white sm:text-lg">{item.title}</h3>
          </div>
          <div className="flex items-center gap-3">
            {items.length > 1 && (
              <span className="text-xs font-medium text-white/60">
                {activeIndex + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-cc-primary"
              aria-label="Close photo preview"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black">
          <img
            src={item.image}
            alt={item.alt || item.title}
            className="max-h-[76vh] w-full object-contain"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-cc-primary"
                aria-label="Previous photo"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-cc-primary"
                aria-label="Next photo"
              >
                <ChevronRightIcon />
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

/**
 * Architectural offset-frame showcase for a single hero/landmark photograph
 * (no external description box underneath; opens full-screen lightbox on click).
 */
export function CampusFeaturedFrame({ image, title, tag, alt }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative pb-3 pr-3">
        <div
          className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-cc-gold/40 bg-gradient-to-br from-cc-primary/15 via-cc-gold/20 to-cc-primary-deeper/10"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900 text-left shadow-cc transition-all duration-500 hover:-translate-y-0.5 hover:shadow-xl"
          aria-label={`View ${title} full size`}
        >
          <img
            src={image}
            alt={alt || title}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-[image:var(--gradient-gold)] opacity-90"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition-opacity duration-500 group-hover:from-cc-primary-deeper/85" />

          <span className="absolute right-3.5 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
            <ExpandIcon width={15} height={15} />
          </span>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-5">
            <div>
              {tag && (
                <span className="mb-1.5 inline-block rounded-full bg-cc-gold/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cc-primary-deeper">
                  {tag}
                </span>
              )}
              <p className="text-base font-bold text-white transition-colors duration-300 group-hover:text-cc-gold sm:text-lg">
                {title}
              </p>
            </div>
          </div>
        </button>
      </div>

      {open && (
        <PhotoLightbox
          items={[{ image, title, tag, alt }]}
          activeIndex={0}
          onClose={() => setOpen(false)}
          onChangeIndex={() => {}}
        />
      )}
    </>
  );
}

/**
 * Computes responsive grid column spans + aspect ratio for symmetric bento mosaic patterns.
 */
function getBentoCellClasses(index, total) {
  if (total === 3) {
    return index === 0
      ? 'md:col-span-7 md:row-span-2 min-h-[260px] md:min-h-[380px]'
      : 'md:col-span-5 aspect-[16/9] md:aspect-auto md:min-h-[182px]';
  }
  if (total === 6) {
    if (index === 0) return 'md:col-span-7 aspect-[16/10] md:aspect-auto md:h-[300px]';
    if (index === 1) return 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-[300px]';
    if (index === 4) return 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-[260px]';
    if (index === 5) return 'md:col-span-7 aspect-[16/10] md:aspect-auto md:h-[260px]';
    return 'md:col-span-6 aspect-[16/10] md:aspect-auto md:h-[240px]';
  }
  // Modulo-6 rhythm for larger galleries (e.g., 18 items)
  const pos = index % 6;
  if (pos === 0) return 'sm:col-span-6 lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[300px]';
  if (pos === 1) return 'sm:col-span-6 lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-[300px]';
  if (pos === 4) return 'sm:col-span-6 lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-[260px]';
  if (pos === 5) return 'sm:col-span-6 lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[260px]';
  return 'sm:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-[250px]';
}

/**
 * Full-bleed interactive photo gallery (`variant="bento"` or `"grid"`) with
 * zero text descriptions below cards and a built-in keyboard-navigable lightbox.
 */
export function CampusGalleryGrid({ items, variant = 'grid', columns }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const containerClass =
    variant === 'bento'
      ? items.length === 3 || items.length === 6
        ? 'grid gap-4 md:grid-cols-12'
        : 'grid gap-4 sm:grid-cols-12'
      : columns === 2 || items.length === 2 || items.length === 4
        ? 'grid gap-5 sm:grid-cols-2'
        : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <div className={containerClass}>
        {items.map((item, idx) => {
          const cellSize =
            variant === 'bento'
              ? getBentoCellClasses(idx, items.length)
              : 'aspect-[16/10]';

          return (
            <button
              key={item.id || item.title}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative flex w-full flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 text-left shadow-cc-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-cc-gold/80 ${cellSize}`}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt || item.title}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Subtle gold top hairline on hover */}
              <span
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-[image:var(--gradient-gold)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Frosted category tag */}
              {item.tag && (
                <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md transition-colors duration-300 group-hover:border-cc-gold/40 group-hover:bg-cc-primary/90">
                  {item.tag}
                </span>
              )}

              {/* Subtle zoom badge top-right on hover */}
              <span className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <ExpandIcon width={14} height={14} />
              </span>

              {/* Bottom gradient vignette + crisp title only */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-60"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0 bg-gradient-to-r from-[#610912]/75 via-[#7d101b]/65 to-transparent transition-[width] duration-700 ease-out group-hover:w-full"
                aria-hidden="true"
              />

              <div className="relative z-20 px-5 pb-4 pt-10">
                <h3 className="text-base font-bold leading-snug text-white transition-all duration-500 group-hover:translate-x-1 group-hover:text-cc-gold sm:text-lg">
                  {item.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {lightboxIdx !== null && (
        <PhotoLightbox
          items={items}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </>
  );
}
