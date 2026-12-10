import { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from './icons';

export default function TestimonialCarousel({ testimonials = [], autoPlayInterval = 3500 }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const total = testimonials.length;

  const goPrev = () => {
    if (total <= 1) return;
    setIndex((i) => (i - 1 + total) % total);
  };

  const goNext = () => {
    if (total <= 1) return;
    setIndex((i) => (i + 1) % total);
  };

  // Automatic slide transition
  useEffect(() => {
    if (total <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, autoPlayInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [total, isPaused, autoPlayInterval]);

  if (!testimonials || total === 0) return null;

  const current = testimonials[index] || testimonials[0];

  return (
    <div
      className="mx-auto max-w-4xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous testimonial"
          className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cc-gray-300 text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary focus:outline-none"
        >
          <ChevronDownIcon className="rotate-90" />
        </button>

        <div className="flex-1 min-w-0 rounded-cc-lg border border-cc-gray-200 bg-cc-bg-card p-5 sm:p-8 shadow-cc-sm transition-opacity duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <div className="flex flex-col items-center text-center sm:w-44 shrink-0 sm:border-r sm:border-cc-gray-200 sm:pr-6">
              {current.photo && (
                <img
                  src={current.photo}
                  alt={current.name}
                  className="h-20 w-20 rounded-full border-2 border-cc-gold/60 object-cover object-top shadow-cc-xs"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <p className="mt-3 text-center font-bold text-cc-primary text-sm sm:text-base">{current.name}</p>
              {current.programme && (
                <p className="mt-0.5 text-center text-xs font-medium text-cc-text-muted-light">{current.programme}</p>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-left text-sm sm:text-[15px] italic leading-relaxed text-cc-text-body">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next testimonial"
          className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cc-gray-300 text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary focus:outline-none"
        >
          <ChevronDownIcon className="-rotate-90" />
        </button>
      </div>

      <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous testimonial"
          className="flex sm:hidden h-8 w-8 items-center justify-center rounded-full border border-cc-gray-300 bg-white text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary focus:outline-none"
        >
          <ChevronDownIcon className="rotate-90" />
        </button>

        <div className="flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={`${t.name}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-cc-primary' : 'bg-cc-gray-300'}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next testimonial"
          className="flex sm:hidden h-8 w-8 items-center justify-center rounded-full border border-cc-gray-300 bg-white text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary focus:outline-none"
        >
          <ChevronDownIcon className="-rotate-90" />
        </button>
      </div>
    </div>
  );
}
