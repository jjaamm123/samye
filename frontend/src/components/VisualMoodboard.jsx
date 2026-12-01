import { Link } from 'react-router-dom';
import { ExternalLink, Map, Mountain, X } from 'lucide-react';
import { PillArrowButton } from './ui/SendPillButton';
import { ItineraryListIcon, SuitcaseIcon } from './ui/CtaIcons';

function MoodCard({ item, onRemove }) {
  const imgSrc = item.cardImage || item.featuredImage || item.heroImage || '';
  const detailsPath =
    item.type === 'tour' ? `/tours/${item._id}` : `/adventures/${item._id}`;

  return (
    <div className="card-hover-fx flex items-center gap-3 rounded-lg border border-gold/20 bg-navy/80 p-2.5 text-gold hover:border-gold">
      <div className="size-16 shrink-0 overflow-hidden rounded-md bg-navy">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={item.title}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-gold/50">
            <Mountain className="size-5" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span
          className={
            item.type === 'adventure'
                ? 'inline-block rounded border border-red-500/35 bg-red-950/50 px-1.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-red-300'
                : 'inline-block rounded border border-gold/30 bg-royal px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold'
          }
        >
          {item.type === 'adventure' ? item.sportType || 'Adventure' : 'Tour'}
        </span>
          <h4 className="mt-1 truncate font-serif text-sm font-normal text-gold">
            {item.title}
          </h4>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <span className="truncate text-xs text-gold tabular-nums">
              {item.duration || ''}
              {item.destination || item.location
                ? ` · ${item.destination || item.location}`
                : ''}
            </span>
            <Link
              to={detailsPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-gold no-underline hover:opacity-80"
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
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-onyx text-gold transition-colors duration-150 hover:border-crimson hover:bg-crimson hover:text-white cursor-pointer"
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
    <aside className="card-hover-fx flex flex-col overflow-hidden rounded-xl border border-gold/25 bg-onyx text-gold hover:border-gold lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)]">
      <div className="border-b border-gold/20 px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
              <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                Expedition Blueprint
              </span>
                <h3 className="mt-1 font-serif text-lg font-normal text-gold tabular-nums">
                  {hasItems
                    ? `${selectedTours.length} Package${selectedTours.length > 1 ? 's' : ''} Selected`
                    : 'Your Moodboard'}
                </h3>
              </div>

              {hasItems && (
                <div className="shrink-0 rounded-md border border-gold/35 bg-navy/75 px-3 py-1.5 text-center text-gold">
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em]">
                      Total Days
                    </span>
                      <strong className="font-serif text-xl font-normal tabular-nums">
                        ~{totalTripDays}
                      </strong>
                    </div>
          )}
                </div>
      </div>

          <div className="flex-1 overflow-y-auto p-5">
            {!hasItems ? (
              <div className="flex flex-col items-center py-8 text-center">
                <Map className="mb-3 size-9 text-gold/60" strokeWidth={1.5} aria-hidden="true" />
                <p className="max-w-xs text-sm leading-relaxed text-gold text-pretty">
                  Add tours and adventures from the package picker to begin building your expedition.
                </p>
                {onFocusPicker && (
                  <PillArrowButton
                    onClick={onFocusPicker}
                    label="Browse Packages"
                    icon={SuitcaseIcon}
                    size="sm"
                    className="mt-4"
                  />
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

          <div className="border-t border-gold/20 bg-navy/45 p-4 text-gold">
            {hasItems ? (
              <>
                <PillArrowButton
                  id="moodboard-cta-btn"
                  onClick={onRequestItinerary}
                  label="Request Custom Itinerary"
                  icon={ItineraryListIcon}
                  size="md"
                  fullWidth
                />
                <p className="mt-2 text-center text-xs text-gold">
                  Our experts respond within 24 hours.
                </p>
              </>
            ) : (
              <p className="text-center text-xs text-gold">
                Select packages to unlock your custom itinerary request.
              </p>
            )}
          </div>
        </aside>
        );
}

        export default VisualMoodboard;
