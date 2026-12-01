import { cn } from '../../lib/cn';

/**
 * Animated shimmer skeleton block for loading states.
 */
export function Skeleton({ className, variant = 'light', shimmer = true, style }) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={cn(
        'rounded-md',
        variant === 'dark' ? 'bg-white/15' : 'bg-sand/70',
        shimmer && (variant === 'dark' ? 'skeleton-shimmer-dark' : 'skeleton-shimmer'),
        className
      )}
    />
  );
}

/**
 * Animated skeleton grid matching package and gallery card layouts.
 */
export function CardGridSkeleton({
  count = 4,
  columns = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  variant = 'landscape',
}) {
  if (variant === 'portrait') {
    return (
      <div className={cn('grid gap-6', columns)} aria-busy="true" aria-label="Loading packages">
        {Array.from({ length: count }).map((_, i) => {
          const delayStyle = { '--skeleton-delay': `${i * 140}ms` };
          return (
            <div
              key={i}
              style={delayStyle}
              className="skeleton-card skeleton-shimmer flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-sand shadow-sm"
            >
              <div className="bg-gradient-to-t from-sand/85 via-sand/30 to-transparent p-5 pt-16">
                <div className="space-y-2.5">
                  <Skeleton shimmer={false} className="h-5 w-4/5 bg-ivory/85" />
                  <Skeleton shimmer={false} className="h-5 w-1/2 bg-ivory/85" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('grid gap-6', columns)} aria-busy="true" aria-label="Loading packages">
      {Array.from({ length: count }).map((_, i) => {
        const delayStyle = { '--skeleton-delay': `${i * 120}ms` };
        return (
          <div
            key={i}
            style={delayStyle}
            className="skeleton-shimmer overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm"
          >
            <Skeleton shimmer={false} className="skeleton-card aspect-[4/3] w-full rounded-none" style={delayStyle} />
            <div className="space-y-3 p-5">
              <Skeleton shimmer={false} className="h-3 w-20" />
              <Skeleton shimmer={false} className="h-6 w-4/5" />
              <Skeleton shimmer={false} className="h-4 w-full" />
              <Skeleton shimmer={false} className="h-4 w-2/3" />
              <div className="flex items-center justify-between border-t border-sand/70 pt-3">
                <Skeleton shimmer={false} className="h-4 w-20" />
                <Skeleton shimmer={false} className="h-5 w-24" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Animated skeleton matching the editorial TourDetails / AdventureDetails split layout.
 */
export function DetailsPageSkeleton() {
  return (
    <div className="min-h-dvh bg-cream" aria-busy="true" aria-label="Loading journey details">
      <div className="grid min-h-[75dvh] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-navy px-8 py-24 lg:px-16">
          <div className="space-y-5">
            <Skeleton variant="dark" className="h-3 w-28" />
            <Skeleton variant="dark" className="h-12 w-4/5" />
            <Skeleton variant="dark" className="h-12 w-3/5" />
            <Skeleton variant="dark" className="h-4 w-full max-w-md bg-white/10" />
            <Skeleton variant="dark" className="h-4 w-3/4 max-w-md bg-white/10" />
            <div className="flex gap-6 border-t border-white/10 pt-6">
              <Skeleton variant="dark" className="h-10 w-24 bg-white/10" />
              <Skeleton variant="dark" className="h-10 w-24 bg-white/10" />
              <Skeleton variant="dark" className="h-10 w-28 bg-white/10" />
            </div>
          </div>
        </div>
        <div className="skeleton-card-dark skeleton-shimmer-dark min-h-[40dvh]" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
        <div className="space-y-4 lg:col-span-4">
          <Skeleton className="h-52 w-full rounded-xl" />
          <Skeleton className="h-36 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
