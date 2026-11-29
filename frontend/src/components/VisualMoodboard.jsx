import { Link } from 'react-router-dom';
import { ExternalLink, Map, MessageSquare, Mountain, X } from 'lucide-react';

function MoodCard({ item, onRemove }) {
  const imgSrc = item.cardImage || item.featuredImage || item.heroImage || '';
  const detailsPath =
    item.type === 'tour' ? `/tours/${item._id}` : `/adventures/${item._id}`;

  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-2.5">
      <div className="size-16 shrink-0 overflow-hidden rounded-md bg-white/10">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={item.title}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-white/40">
            <Mountain className="size-5" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span
          className={
            item.type === 'adventure'
                ? 'inline-block rounded bg-crimson/20 px-1.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-red-300'
                : 'inline-block rounded bg-lapis/30 px-1.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-blue-200'
          }
        >
          {item.type === 'adventure' ? item.sportType || 'Adventure' : 'Tour'}
        </span>
          <h4 className="mt-1 truncate font-serif text-sm font-normal text-white">
            {item.title}
          </h4>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <span className="truncate text-xs text-white/65 tabular-nums">
              {item.duration || ''}
              {item.destination || item.location
                ? ` · ${item.destination || item.location}`
                : ''}
            </span>
            <Link
              to={detailsPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-gold no-underline hover:text-white"
            >
              Details
              <ExternalLink className="size-3" aria-hidden="true" />
            </Link>
          </div>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.uid)}
        aria-label={`Remove ${item.title} from trip`}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors duration-150 hover:border-crimson hover:bg-crimson hover:text-white cursor-pointer"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function VisualMoodboard({
  selectedTours,
  totalTripDays,
  onRequestItinerary,
  onRemove,
  onFocusPicker,
}) {
  const hasItems = (selectedTours?.length ?? 0) > 0;

  return (
    <aside className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-navy text-white lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)]">
      <div className="border-b border-white/10 px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
              <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                Expedition Blueprint
              </span>
                <h3 className="mt-1 font-serif text-lg font-normal text-white tabular-nums">
                  {hasItems
                    ? `${selectedTours.length} Package${selectedTours.length > 1 ? 's' : ''} Selected`
                    : 'Your Moodboard'}
                </h3>
              </div>

              {hasItems && (
                <div className="shrink-0 rounded-md border border-gold/30 bg-gold/10 px-3 py-1.5 text-center">
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/65">
                      Total Days
                    </span>
                      <strong className="font-serif text-xl font-normal text-gold tabular-nums">
                        ~{totalTripDays}
                      </strong>
                    </div>
          )}
                </div>
      </div>

          <div className="flex-1 overflow-y-auto p-5">
            {!hasItems ? (
              <div className="flex flex-col items-center py-8 text-center">
                <Map className="mb-3 size-9 text-white/35" strokeWidth={1.5} aria-hidden="true" />
                <p className="max-w-xs text-sm leading-relaxed text-white/70 text-pretty">
                  Add tours and adventures from the package picker to begin building your expedition.
                </p>
                {onFocusPicker && (
                  <button
                    type="button"
                    onClick={onFocusPicker}
                    className="mt-4 rounded-lg border border-gold/50 px-4 py-2 text-xs font-semibold text-gold transition-colors duration-150 hover:bg-gold hover:text-navy cursor-pointer"
                  >
                    Browse Packages
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {selectedTours.map((item) => (
                  <MoodCard key={item.uid} item={item} onRemove={onRemove} />
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 bg-white/[0.03] p-4">
            {hasItems ? (
              <>
                <button
                  type="button"
                  id="moodboard-cta-btn"
                  onClick={onRequestItinerary}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-navy transition-opacity duration-150 hover:opacity-90 cursor-pointer"
                >
                  <MessageSquare className="size-4" aria-hidden="true" />
                  Request Custom Itinerary
                </button>
                <p className="mt-2 text-center text-xs text-white/65">
                  Our experts respond within 24 hours.
                </p>
              </>
            ) : (
              <p className="text-center text-xs text-white/65">
                Select packages to unlock your custom itinerary request.
              </p>
            )}
          </div>
        </aside>
        );
}

        export default VisualMoodboard;
