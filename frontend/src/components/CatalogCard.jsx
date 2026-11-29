import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/cn';

/**
 * Cinematic full-bleed catalog card used by TourCard and AdventureCard.
 *
 * Layout:
 *   - Full-bleed image background (aspect-[16/9] on mobile, fixed height on md+)
 *   - Left-to-right dark gradient overlay, appears on hover
 *   - Index number top-left
 *   - Duration · Eyebrow pill top-right
 *   - Title + description bottom-left
 *   - Feature tags bottom-left (below description)
 *   - Price + CTA bottom-right
 *
 * Props:
 *   index      – card position number (1-based, shown as 01, 02 …)
 *   to         – React Router link target
 *   imageUrl   – card/hero image URL
 *   eyebrow    – location / destination / sport type (shown in top pill)
 *   title      – headline
 *   description – short summary
 *   duration   – e.g. "7 Days"
 *   tags       – string[] of small feature pills (e.g. ["Hut stays", "Guide"])
 *   priceNode  – ReactNode for the price (from PriceDisplay)
 *   ctaLabel   – button text (default "View Details")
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

  // Build the top-right meta pill: "7 DAYS · NEPAL" style
  const metaParts = [
    duration && duration.toString().toUpperCase(),
    eyebrow && eyebrow.toString().toUpperCase(),
  ].filter(Boolean);
  const metaLabel = metaParts.join(' · ');

  return (
    <Link
      to={to}
      className="group relative flex h-56 w-full overflow-hidden rounded-2xl no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:h-64 lg:h-72"
    >
      {/* ── Background image ─────────────────────────── */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
        />
      ) : (
        <div className="absolute inset-0 bg-navy/80" aria-hidden="true" />
      )}

      {/* ── Base dark scrim (always visible, subtle) ── */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent"
        aria-hidden="true"
      />

      {/* ── Hover gradient (stronger, fades in) ──────── */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* ── Bottom fade for readability ───────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/70 to-transparent"
        aria-hidden="true"
      />

      {/* ── Card content ─────────────────────────────── */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5 md:p-6">

        {/* Top row: index number + meta pill */}
        <div className="flex items-start justify-between gap-4">
          {indexLabel && (
            <span
              className="font-serif text-4xl font-normal leading-none text-white/80 md:text-5xl"
              aria-hidden="true"
            >
              {indexLabel}
            </span>
          )}

          {metaLabel && (
            <span className="ml-auto shrink-0 rounded-full border border-white/30 bg-navy/40 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
              {metaLabel}
            </span>
          )}
        </div>

        {/* Bottom block: title / description / tags | price / CTA */}
        <div className="flex items-end justify-between gap-4">

          {/* Left: title + description + tags */}
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-xl font-normal leading-snug text-white text-balance md:text-2xl">
              {title}
            </h3>

            {description && (
              <p className="mt-1.5 line-clamp-2 max-w-xs text-sm leading-relaxed text-white/75 text-pretty">
                {description}
              </p>
            )}

            {tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy/50 px-3 py-1 font-sans text-[11px] font-medium text-white/90 backdrop-blur-sm"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right: price + CTA */}
          <div className="flex shrink-0 flex-col items-end gap-2.5">
            {priceNode && (
              <div className="text-right">
                <div className="font-serif text-2xl font-normal leading-none text-white tabular-nums md:text-3xl">
                  {priceNode}
                </div>
                <span className="mt-0.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-white/60">
                  Per Person
                </span>
              </div>
            )}

            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold text-navy transition-colors duration-200',
                'bg-gold group-hover:bg-white'
              )}
            >
              {ctaLabel}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
