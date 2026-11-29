import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/cn';

/**
 * Editorial full-bleed portrait catalog card used by TourCard and AdventureCard.
 *
 * Rest state:
 *   - Clean portrait photograph with no overall gradient or floating text boxes
 *   - Bottom gradient vignette displaying the package title cleanly
 *
 * Hover / focus-visible state:
 *   - Smooth zoom & gentle brightness focus on the photograph
 *   - Top index + metadata frosted pills fade in softly
 *   - Bottom frosted-glass details panel fades in smoothly from the bottom
 */
export default function CatalogCard({
  index,
  to,
  imageUrl,
  eyebrow,
  title,
  description,
  duration,
  tags = [],
  priceNode,
  ctaLabel = 'View Details',
}) {
  const indexLabel = index != null ? String(index).padStart(2, '0') : null;

  const metaParts = [
    duration && duration.toString().toUpperCase(),
    eyebrow && eyebrow.toString().toUpperCase(),
  ].filter(Boolean);
  const metaLabel = metaParts.join(' · ');

  const visibleTags = tags.slice(0, 3);

  return (
    <Link
      to={to}
      className="group relative flex aspect-[3/4] w-full overflow-hidden rounded-2xl border border-sand/60 bg-navy no-underline shadow-md transition-[transform,box-shadow] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {/* Clean full-bleed photograph */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="transform-gpu absolute inset-0 size-full object-cover transition-[transform,filter] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:brightness-105 group-focus-visible:scale-[1.05] group-focus-visible:brightness-105"
        />
      ) : (
        <div className="absolute inset-0 bg-navy/85" aria-hidden="true" />
      )}

      {/* Rest state only: bottom gradient + package title (fades out smoothly on hover) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-44 flex-col justify-end bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-5 opacity-100 transition-opacity duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-focus-visible:opacity-0"
        aria-hidden="true"
      >
      <span className="block font-serif text-xl font-normal leading-snug text-white line-clamp-2 text-balance md:text-[1.35rem]">
        {title}
      </span>
    </div>

  {/* Hover / focus-visible overlay: top frosted pills + bottom frosted box gliding in */ }
  <div className="relative z-20 flex h-full w-full flex-col justify-between p-3.5 sm:p-4">
    {/* Top row: fades in softly on hover */}
    <div className="flex items-start justify-between gap-2.5 -translate-y-1.5 opacity-0 transition-[opacity,transform] duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
      {indexLabel && (
        <span
          className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-navy/55 px-3 py-1.5 font-serif text-2xl font-normal leading-none text-white/95 shadow-sm backdrop-blur-md md:text-3xl"
          aria-hidden="true"
        >
          {indexLabel}
        </span>
      )}

            { metaLabel && (
              <span className="ml-auto max-w-[68%] truncate rounded-full border border-white/20 bg-navy/55 px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-white/95 shadow-sm backdrop-blur-md">
                {metaLabel}
              </span>
            )}
        </div>

        {/* Bottom translucent glass details box: fades in cleanly from the bottom */}
        <div className="translate-y-4 rounded-xl border border-white/20 bg-navy/60 p-3.5 opacity-0 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4">
          <h3 className="font-serif text-xl font-normal leading-snug text-white line-clamp-2 text-balance md:text-[1.35rem]">
            {title}
          </h3>

          {description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80 text-pretty sm:text-sm">
              {description}
            </p>
          )}

          {visibleTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-white/95"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-white/15 pt-3">
            {priceNode ? (
              <div className="min-w-0">
                <div className="font-serif text-xl font-normal leading-none text-white tabular-nums md:text-2xl">
                  {priceNode}
                </div>
                <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-white/65">
                  Per Person
                </span>
              </div>
            ) : (
              <span />
            )}

                    <span
                      className={cn(
                        'ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 py-2 font-sans text-xs font-semibold text-navy shadow-sm',
          'transition-colors duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-white'
              )}
            >
          {ctaLabel}
          <ArrowRight
            className="size-3.5 transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </div>
  </div>
    </Link >
  );
}
