import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Tabs } from '@base-ui/react/tabs';
import {
  ArrowRight,
  Check,
  Globe,
  Map,
  Phone,
  Shield,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { Skeleton } from '../components/ui/Skeleton';
import { PillArrowButton } from '../components/ui/SendPillButton';
import { SuitcaseIcon } from '../components/ui/CtaIcons';
import VisualMoodboard from '../components/VisualMoodboard';
import MultiStepLeadModal from '../components/MultiStepLeadModal';
import { cn } from '../lib/cn';

const INTENSITY_RANK = {
  Easy: 1,
  Moderate: 2,
  Hard: 3,
  Challenging: 4,
  Intense: 4,
  Extreme: 5,
};

const INTENSITY_BADGE = {
  Easy: 'text-emerald-300 border-emerald-500/40 bg-emerald-950/50',
  Moderate: 'text-amber-300 border-amber-500/40 bg-amber-950/50',
  Hard: 'text-red-300 border-red-500/40 bg-red-950/50',
  Challenging: 'text-red-300 border-red-500/40 bg-red-950/50',
  Intense: 'text-amber-300 border-amber-500/40 bg-amber-950/50',
  Extreme: 'text-red-300 border-red-500/40 bg-red-950/50',
};

const FIELD_CLASS =
  'w-full rounded-lg border border-gold/30 bg-navy px-3.5 py-2 text-sm text-gold placeholder:text-gold/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold';

const INTENSITY_DOT = {
  Easy: 'bg-emerald-500',
  Moderate: 'bg-amber-500',
  Hard: 'bg-crimson',
  Challenging: 'bg-crimson',
  Intense: 'bg-amber-600',
  Extreme: 'bg-crimson',
};

export default function CustomTour() {
  const searchInputRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [tours, setTours] = useState([]);
  const [adventures, setAdventures] = useState([]);
  const [loadingTours, setLoadingTours] = useState(true);
  const [loadingAdv, setLoadingAdv] = useState(true);
  const [pickerTab, setPickerTab] = useState('tours');
  const [pickerSearch, setPickerSearch] = useState('');

  const [tripItems, setTripItems] = useState([]);
  const [groupSize, setGroupSize] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [tripName, setTripName] = useState('My Custom Journey');

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/tours`)
      .then((r) => {
        const data = r.data;
        const arr = Array.isArray(data)
          ? data
          : Array.isArray(data?.tours)
            ? data.tours
            : Array.isArray(data?.data)
              ? data.data
              : [];
        setTours(arr);
      })
      .catch(() => { })
      .finally(() => setLoadingTours(false));

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/adventures`)
      .then((r) => {
        const data = r.data;
        const arr = Array.isArray(data)
          ? data
          : Array.isArray(data?.adventures)
            ? data.adventures
            : Array.isArray(data?.data)
              ? data.data
              : [];
        setAdventures(arr);
      })
      .catch(() => { })
      .finally(() => setLoadingAdv(false));
  }, []);

  const addItem = (item, type) => {
    const already = tripItems.some((i) => i._id === item._id && i.type === type);
    if (already) return;
    setTripItems((prev) => [
      ...prev,
      { ...item, type, uid: `${type}-${item._id}-${Date.now()}` },
    ]);
  };

  const removeItem = (uid) =>
    setTripItems((prev) => prev.filter((i) => i.uid !== uid));

  const focusPicker = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const transitDays = useMemo(() => {
    const destinations = [
      ...new Set(
        tripItems.map((i) => i.destination || i.location || '').filter(Boolean)
      ),
    ];
    return Math.max(0, destinations.length - 1);
  }, [tripItems]);

  const totalTripDays = useMemo(() => {
    const baseDays = tripItems.reduce((acc, i) => {
      const match =
        String(i.duration || '').match(/(\d+)\s*Day/i) ||
        String(i.duration || '').match(/^(\d+)$/);
      const days = match ? parseInt(match[1], 10) : 0;
      return acc + days;
    }, 0);
    return Math.ceil(baseDays + transitDays);
  }, [tripItems, transitDays]);

  const maxIntensity = useMemo(() => {
    const tags = tripItems.map((i) => i.difficulty || i.intensity).filter(Boolean);
    if (tags.length === 0) return null;
    return tags.reduce((best, cur) =>
      (INTENSITY_RANK[cur] ?? 0) > (INTENSITY_RANK[best] ?? 0) ? cur : best
    );
  }, [tripItems]);

  const hasBothTypes = useMemo(() => {
    const hasTour = tripItems.some((i) => i.type === 'tour');
    const hasAdv = tripItems.some((i) => i.type === 'adventure');
    return hasTour && hasAdv;
  }, [tripItems]);

  const safeTours = Array.isArray(tours) ? tours : [];
  const safeAdventures = Array.isArray(adventures) ? adventures : [];

  const filteredTours = safeTours.filter(
    (t) =>
      !pickerSearch ||
      t.title?.toLowerCase().includes(pickerSearch.toLowerCase()) ||
      t.destination?.toLowerCase().includes(pickerSearch.toLowerCase())
  );
  const filteredAdventures = safeAdventures.filter(
    (a) =>
      !pickerSearch ||
      a.title?.toLowerCase().includes(pickerSearch.toLowerCase()) ||
      a.sportType?.toLowerCase().includes(pickerSearch.toLowerCase()) ||
      a.location?.toLowerCase().includes(pickerSearch.toLowerCase())
  );

  const isAdded = (item, type) =>
    tripItems.some((i) => i._id === item._id && i.type === type);

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Hero */}
      <section
        className="relative flex min-h-[40dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-12 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl text-white">
            <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Custom Itineraries
            </span>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
                Build Your Expedition
              </h1>
            </div>
          </section>

          {/* 3-Column Builder */}
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-start lg:grid-cols-[340px_1fr_360px]">
            {/* Left: Package Picker */}
            <aside className="border-b border-gold/25 bg-onyx p-6 text-gold lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:border-r lg:border-b-0">
              <div className="mb-4">
                  <h2 className="font-serif text-xl font-normal text-gold text-balance">
                    Choose Your Packages
                  </h2>
                  <p className="mt-1 text-xs text-gold text-pretty">
                    Select tours and adventures to add to your itinerary.
                  </p>
              </div>

              <input
                ref={searchInputRef}
                type="text"
                aria-label="Search tours or adventures"
                className={`${FIELD_CLASS} mb-3`}
                placeholder="Search tours or adventures..."
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
              />

              <Tabs.Root value={pickerTab} onValueChange={setPickerTab}>
                <Tabs.List className="mb-4 grid grid-cols-2 gap-1.5 rounded-lg border border-gold/25 bg-navy p-1">
                  <Tabs.Tab
                    value="tours"
                    className={cn(
                      'rounded-md py-2 text-xs font-bold transition-colors duration-150 tabular-nums cursor-pointer',
                      pickerTab === 'tours'
                        ? 'bg-royal text-gold'
                        : 'text-gold/75 hover:text-gold'
                    )}
                  >
                    Tours ({filteredTours.length})
                  </Tabs.Tab>
                  <Tabs.Tab
                    value="adventures"
                    className={cn(
                      'rounded-md py-2 text-xs font-bold transition-colors duration-150 tabular-nums cursor-pointer',
                      pickerTab === 'adventures'
                        ? 'bg-royal text-gold'
                        : 'text-gold/75 hover:text-gold'
                    )}
                  >
                    Adventures ({filteredAdventures.length})
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.Root>

              <div className="space-y-3">
                {pickerTab === 'tours' &&
                  (loadingTours ? (
                    <div className="space-y-3" aria-busy="true">
                      {[1, 2, 3].map((n) => (
                        <Skeleton key={n} className="h-28 w-full rounded-lg bg-navy/70" />
                      ))}
                    </div>
                  ) : filteredTours.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-gold/30 bg-navy/50 p-6 text-center">
                      <p className="text-sm text-gold">No tours match your search.</p>
                      {pickerSearch && (
                        <button
                          type="button"
                          onClick={() => setPickerSearch('')}
                          className="mt-2 text-xs font-semibold text-gold hover:underline cursor-pointer"
                        >
                          Clear search
                        </button>
                      )}
                    </div>
                  ) : (
                    filteredTours.map((tour) => (
                      <PickerItem
                        key={tour._id}
                        item={tour}
                        type="tour"
                        added={isAdded(tour, 'tour')}
                        onAdd={() => addItem(tour, 'tour')}
                        badge={tour.destination}
                        meta={tour.duration}
                        difficulty={tour.difficulty}
                      />
                    ))
                  ))}

                {pickerTab === 'adventures' &&
                  (loadingAdv ? (
                    <div className="space-y-3" aria-busy="true">
                      {[1, 2, 3].map((n) => (
                        <Skeleton key={n} className="h-28 w-full rounded-lg bg-navy/70" />
                      ))}
                    </div>
                  ) : filteredAdventures.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-gold/30 bg-navy/50 p-6 text-center">
                      <p className="text-sm text-gold">No adventures match your search.</p>
                      {pickerSearch && (
                        <button
                          type="button"
                          onClick={() => setPickerSearch('')}
                          className="mt-2 text-xs font-semibold text-gold hover:underline cursor-pointer"
                        >
                          Clear search
                        </button>
                      )}
                    </div>
                  ) : (
                    filteredAdventures.map((adv) => (
                      <PickerItem
                        key={adv._id}
                        item={adv}
                        type="adventure"
                        added={isAdded(adv, 'adventure')}
                        onAdd={() => addItem(adv, 'adventure')}
                        badge={adv.sportType || adv.location}
                        meta={adv.duration}
                        difficulty={adv.intensity}
                      />
                    ))
                  ))}
              </div>
            </aside>

            {/* Center: Trip Timeline */}
            <main className="p-6 md:p-8">
              <div className="mb-5">
                  <h2 className="font-serif text-2xl font-normal text-navy text-balance">
                    Your Trip
                  </h2>
                  <p className="mt-1 text-sm text-muted-ink tabular-nums">
                    {tripItems.length} package{tripItems.length !== 1 ? 's' : ''} selected
                  </p>
              </div>

              <input
                type="text"
                aria-label="Trip name"
                className="mb-6 w-full border-b-2 border-sand bg-transparent py-2.5 font-serif text-xl font-normal text-navy placeholder:text-muted-ink/60 focus-visible:border-royal focus-visible:outline-none"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                placeholder="Name your journey..."
              />

              <div className="card-hover-fx mb-8 grid grid-cols-1 gap-4 rounded-xl border border-gold/25 bg-onyx p-5 text-gold hover:border-gold sm:grid-cols-3">
                <div>
                    <span className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                      Group Size
                    </span>
                    <div className="flex items-center overflow-hidden rounded-lg border border-gold/30 bg-navy">
                      <button
                        type="button"
                        aria-label="Decrease group size"
                        onClick={() => setGroupSize((s) => Math.max(1, s - 1))}
                        className="inline-flex size-10 items-center justify-center text-base font-bold text-gold hover:bg-royal cursor-pointer"
                      >
                        −
                      </button>
                      <span className="flex-1 text-center text-sm font-bold text-gold tabular-nums">
                        {groupSize}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase group size"
                        onClick={() => setGroupSize((s) => s + 1)}
                        className="inline-flex size-10 items-center justify-center text-base font-bold text-gold hover:bg-royal cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="mt-1 block text-xs text-gold">
                      Number of travellers
                    </span>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="builder-travel-date"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold"
                  >
                    Preferred Travel Date
                  </label>
                  <input
                    id="builder-travel-date"
                    type="date"
                    className={`${FIELD_CLASS} [color-scheme:dark]`}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {tripItems.length === 0 ? (
                <div className="card-hover-fx flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gold/35 bg-onyx px-6 py-16 text-center text-gold hover:border-gold">
                  <Map className="mb-3 size-10 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <p className="max-w-xs text-sm leading-relaxed text-gold text-pretty">
                    Your trip is empty. Add packages from the picker to begin shaping your expedition.
                  </p>
                  <PillArrowButton
                    onClick={focusPicker}
                    label="Browse Packages"
                    icon={SuitcaseIcon}
                    size="sm"
                    className="mt-4"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  {tripItems.map((item, index) => (
                    <div key={item.uid} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            'flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/30 text-xs font-bold shadow-xs',
                            item.type === 'adventure' ? 'bg-crimson text-white' : 'bg-royal text-gold'
                          )}
                        >
                          {item.type === 'adventure' ? 'A' : 'T'}
                        </div>
                        {index < tripItems.length - 1 && (
                          <div className="my-1 h-7 w-px bg-sand" aria-hidden="true" />
                        )}
                      </div>

                      <div className="card-hover-fx flex-1 rounded-xl border border-gold/25 bg-onyx p-4 text-gold hover:border-gold">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span
                              className={cn(
                                'mb-1.5 inline-block rounded px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em]',
                                item.type === 'adventure'
                                  ? 'border border-red-500/35 bg-red-950/50 text-red-300'
                                  : 'border border-gold/30 bg-royal text-gold'
                              )}
                            >
                              {item.type === 'adventure'
                                ? item.sportType || 'Adventure'
                                : 'Tour'}
                            </span>
                              <h3 className="font-serif text-base font-normal text-gold text-balance">
                                {item.title}
                              </h3>
                                <div className="mt-1 flex flex-wrap gap-3 font-sans text-xs font-medium uppercase tracking-[0.15em] text-gold tabular-nums">
                                  <span>{item.destination || item.location}</span>
                                  <span>{item.duration}</span>
                                </div>
                              </div>

                              <button
                                type="button"
                                aria-label={`Remove ${item.title}`}
                                onClick={() => removeItem(item.uid)}
                                className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-gold transition-colors duration-150 hover:bg-red-950/50 hover:text-red-300 cursor-pointer"
                              >
                                <X className="size-4" aria-hidden="true" />
                              </button>
                          </div>
                        </div>
                      </div>
              ))}

                      {transitDays > 0 && (
                        <p className="pl-12 text-xs italic text-muted-ink tabular-nums">
                          + {transitDays} transit day{transitDays > 1 ? 's' : ''} added for multi-destination travel
                        </p>
                      )}
                    </div>
                  )}

                  {totalTripDays > 0 && (
                    <div className="mt-8 border-t border-sand pt-6">
                      <div className="card-hover-fx inline-flex flex-col rounded-lg border border-gold/25 bg-onyx px-5 py-3 text-gold hover:border-gold">
                          <span className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-gold">Total Duration</span>
                          <strong className="mt-0.5 font-serif text-xl font-normal text-gold tabular-nums">
                            ~{totalTripDays} Days
                          </strong>
                      </div>
                    </div>
                  )}

                  {tripItems.length > 0 && (
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap gap-3">
                {maxIntensity && (
                  <div className="card-hover-fx flex flex-1 items-center gap-2.5 rounded-lg border border-gold/25 bg-onyx px-4 py-3 text-gold hover:border-gold">
                    <span
                      className={cn(
                        'size-2.5 shrink-0 rounded-full',
                        INTENSITY_DOT[maxIntensity] || 'bg-slate-400'
                      )}
                    />
                    <div>
                      <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                        Max Intensity
                      </span>
                      <span className="text-sm font-semibold text-gold">
                        {maxIntensity}
                      </span>
                    </div>
                  </div>
                )}

                {hasBothTypes && (
                  <div className="card-hover-fx flex flex-1 items-center gap-2.5 rounded-lg border border-gold/25 bg-onyx px-4 py-3 text-gold hover:border-gold">
                    <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                        Bundle
                      </span>
                      <span className="text-sm font-semibold text-gold">
                        Tour + Adventure
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="card-hover-fx grid grid-cols-3 overflow-hidden rounded-lg border border-gold/25 bg-onyx text-gold hover:border-gold">
                {[
                  { icon: Shield, label: 'Trip Protection', sub: 'Expert-guided safety' },
                  { icon: Globe, label: 'Visa Support', sub: 'End-to-end assistance' },
                  { icon: Phone, label: '24/7 Support', sub: 'On-trip helpline' },
                ].map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.label}
                      className="flex flex-col items-center border-r border-gold/20 p-3 text-center last:border-r-0"
                    >
                      <Icon className="mb-1 size-4 text-gold" aria-hidden="true" />
                      <span className="text-xs font-bold text-gold">{badge.label}</span>
                      <span className="text-[11px] text-gold">{badge.sub}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>

        {/* Right: Moodboard */}
        <div className="p-6 lg:py-8 lg:pr-8 lg:pl-4">
          <VisualMoodboard
            selectedTours={tripItems}
            totalTripDays={totalTripDays}
            onRequestItinerary={() => setIsModalOpen(true)}
            onRemove={removeItem}
            onFocusPicker={focusPicker}
          />
        </div>
      </div>

      <MultiStepLeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedTours={tripItems}
        tripName={tripName}
      />
    </div>
              );
}

              function PickerItem({item, type, added, onAdd, badge, meta, difficulty}) {
  const detailsPath =
              type === 'tour' ? `/tours/${item._id}` : `/adventures/${item._id}`;

              return (
              <div
                className={cn(
                  'card-hover-fx rounded-lg border p-3.5 text-gold hover:border-gold',
                  added ? 'border-emerald-500/50 bg-navy/85' : 'border-gold/25 bg-onyx'
                )}
              >
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {badge && (
          <span className="rounded border border-gold/30 bg-royal px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
            {badge}
          </span>
        )}
        {difficulty && (
          <span
            className={cn(
              'rounded border px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em]',
              INTENSITY_BADGE[difficulty] || 'border-gold/30 bg-navy text-gold'
            )}
          >
            {difficulty}
          </span>
        )}
      </div>

      <h3 className="font-serif text-sm font-normal leading-snug text-gold line-clamp-2 text-balance">
        {item.title}
      </h3>
      {meta && (
        <p className="mt-1 font-sans text-xs font-medium uppercase tracking-[0.15em] text-gold tabular-nums">{meta}</p>
      )}

      <div className="mt-3 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={onAdd}
          disabled={added}
          className={cn(
            'inline-flex w-full items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-colors duration-150',
            added
              ? 'border border-emerald-500/50 bg-emerald-950/70 text-gold cursor-default'
              : 'cta-brand cursor-pointer'
          )}
        >
          {added ? (
            <>
              <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
              Added
            </>
          ) : (
            <>
              <SuitcaseIcon className="size-4 shrink-0" />
              Add to Trip
            </>
          )}
        </button>

        <Link
          to={detailsPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1 rounded-md border border-gold/30 bg-navy/75 py-1 text-xs font-semibold text-gold no-underline transition-colors duration-150 hover:border-gold hover:bg-royal hover:text-gold"
        >
          View Details
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
                  );
}
