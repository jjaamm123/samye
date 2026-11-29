import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/cn';

function HeroCarousel({ images = [], heroImage = '' }) {
  const slides = images.length > 0 ? images : heroImage ? [heroImage] : [];
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const rootRef = useRef(null);

  const goNext = useCallback(() => {
    setActive((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setActive((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || !isVisible) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext, slides.length, isVisible]);

  if (!slides.length) {
    return (
        <div className="flex min-h-[42dvh] lg:min-h-dvh w-full items-center justify-center bg-navy font-sans text-xs uppercase tracking-[0.15em] text-white/30">
          No Images
        </div>
        );
  }

        return (
        <div
          ref={rootRef}
          className="relative min-h-[42dvh] lg:min-h-dvh w-full overflow-hidden bg-navy"
          aria-label="Gallery image carousel"
        >
          {slides.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={`Slide ${i + 1}`}
              aria-hidden={i !== active}
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-200 ease-out',
                i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
              )}
            />
          ))}

          <div className="pointer-events-none absolute inset-0 bg-navy/20" />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute top-1/2 left-4 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/80 text-white transition-colors duration-150 hover:border-lapis hover:bg-lapis focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute top-1/2 right-4 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/80 text-white transition-colors duration-150 hover:border-lapis hover:bg-lapis focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>

              <div
                className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
                role="tablist"
                aria-label="Slide indicators"
              >
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Go to image ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={cn(
                      'size-2 rounded-full transition-colors duration-150 cursor-pointer',
                      i === active ? 'bg-white' : 'bg-white/45 hover:bg-white/75'
                    )}
                  />
                ))}
              </div>

              <div
                className="absolute right-5 bottom-5 z-10 rounded bg-navy/75 px-2.5 py-1 text-xs font-semibold text-white/90 tabular-nums"
                aria-live="polite"
              >
                {active + 1} / {slides.length}
              </div>
            </>
          )}
        </div>
        );
}

        export default HeroCarousel;
