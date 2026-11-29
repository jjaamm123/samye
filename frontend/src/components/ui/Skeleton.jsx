import { cn } from '../../lib/cn';

/**
 * Structural skeleton block for loading states (no gradients or layout animation).
 */
export function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-md bg-sand/60', className)}
    />
  );
}

/**
 * Structural skeleton grid matching package and gallery card layouts.
 */
export function CardGridSkeleton({
  count = 4,
  columns = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  variant = 'landscape',
}) {
  if (variant === 'portrait') {
    return (
      <div className={cn('grid gap-6', columns)} aria-busy="true" aria-label="Loading packages">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-sand bg-sand/35 p-5 shadow-sm"
          >
              <div className="space-y-2">
                <Skeleton className="h-6 w-3/4 bg-white/75" />
                <Skeleton className="h-6 w-1/2 bg-white/75" />
              </div>
            </div>
          ))}
          </div>
        );
    }

        return (
        <div className={cn('grid gap-6', columns)} aria-busy="true" aria-label="Loading packages">
          {Array.from({ length: count }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-sand bg-white shadow-sm"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex items-center justify-between border-t border-sand/70 pt-3">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
        );
  }

        /**
         * Structural skeleton matching the editorial TourDetails / AdventureDetails split layout.
         */
        export function DetailsPageSkeleton() {
    return (
        <div className="min-h-dvh bg-cream" aria-busy="true" aria-label="Loading journey details">
          <div className="grid min-h-[75dvh] grid-cols-1 lg:grid-cols-2">
            <div className="flex flex-col justify-center bg-navy px-8 py-24 lg:px-16">
              <div className="space-y-5">
                <div className="h-3 w-28 rounded bg-white/15" />
                <div className="h-12 w-4/5 rounded bg-white/15" />
                <div className="h-12 w-3/5 rounded bg-white/15" />
                <div className="h-4 w-full max-w-md rounded bg-white/10" />
                <div className="h-4 w-3/4 max-w-md rounded bg-white/10" />
                <div className="flex gap-6 border-t border-white/10 pt-6">
                  <div className="h-10 w-24 rounded bg-white/10" />
                  <div className="h-10 w-24 rounded bg-white/10" />
                  <div className="h-10 w-28 rounded bg-white/10" />
                </div>
              </div>
            </div>
            <div className="min-h-[40dvh] bg-navy/90" />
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
