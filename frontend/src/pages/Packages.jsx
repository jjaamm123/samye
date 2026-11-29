import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Tabs } from '@base-ui/react/tabs';
import { Search, Map, Activity, AlertCircle, Filter, X } from 'lucide-react';
import TourCard from '../components/TourCard';
import AdventureCard from '../components/AdventureCard';
import { CurrencyContext } from '../context/currency-context';
import Navbar from '../components/Navbar';
import { CardGridSkeleton } from '../components/ui/Skeleton';
import { cn } from '../lib/cn';

function Packages() {
  const { currency, toggleCurrency } = useContext(CurrencyContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [tours, setTours] = useState([]);
  const [adventures, setAdventures] = useState([]);
  const [loadingTours, setLoadingTours] = useState(true);
  const [loadingAdv, setLoadingAdv] = useState(true);
  const [errorTours, setErrorTours] = useState(null);
  const [errorAdv, setErrorAdv] = useState(null);

  const activeCategory =
    searchParams.get('category') === 'adventures' ? 'adventures' : 'tours';
  const [search, setSearch] = useState('');
  const [adventureFilter, setAdventureFilter] = useState('All');

  const tourFilterParams = new URLSearchParams(searchParams);
  tourFilterParams.delete('category');
  const tourQueryStr = tourFilterParams.toString();

  useEffect(() => {
    const endpoint = tourQueryStr ? `/api/tours?${tourQueryStr}` : '/api/tours';
    let cancelled = false;

    axios
      .get(`${import.meta.env.VITE_API_URL}${endpoint}`)
      .then((r) => {
        if (cancelled) return;
        const data = r.data;
        const arr = Array.isArray(data)
          ? data
          : Array.isArray(data?.tours)
            ? data.tours
            : Array.isArray(data?.data)
              ? data.data
              : [];
        setTours(arr);
        setErrorTours(null);
      })
      .catch(() => {
        if (!cancelled) setErrorTours('Could not load tour packages.');
      })
      .finally(() => {
        if (!cancelled) setLoadingTours(false);
      });

    return () => {
      cancelled = true;
    };
  }, [tourQueryStr]);

  useEffect(() => {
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
      .catch(() => setErrorAdv('Could not load adventure packages.'))
      .finally(() => setLoadingAdv(false));
  }, []);

  const handleCategorySwitch = (cat) => {
    setSearch('');
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'adventures') {
      newParams.set('category', 'adventures');
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const updateFilter = (key, value) => {
    setLoadingTours(true);
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    if (tourQueryStr) setLoadingTours(true);
    const newParams = new URLSearchParams();
    if (activeCategory === 'adventures') {
      newParams.set('category', 'adventures');
    }
    setSearchParams(newParams);
    setSearch('');
    setAdventureFilter('All');
  };

  const safeTours = Array.isArray(tours) ? tours : [];
  const safeAdventures = Array.isArray(adventures) ? adventures : [];

  const filteredTours = safeTours.filter((t) => {
    return (
      !search ||
      t.title?.toLowerCase().includes(search.toLowerCase()) ||
      t.destination?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const adventureFilterOptions = [
    'All',
    ...new Set(safeAdventures.map((a) => a.intensity).filter(Boolean)),
  ];
  const filteredAdventures = safeAdventures.filter((a) => {
    const matchFilter =
      adventureFilter === 'All' || a.intensity === adventureFilter;
    const matchSearch =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.sportType?.toLowerCase().includes(search.toLowerCase()) ||
      a.location?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const isTours = activeCategory === 'tours';
  const loading = isTours ? loadingTours : loadingAdv;
  const error = isTours ? errorTours : errorAdv;
  const count = isTours ? filteredTours.length : filteredAdventures.length;

  const heroImage = isTours
    ? 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80'
    : 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1920&q=80';

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Hero */}
      <section
        className="relative flex min-h-[44dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-14 text-center"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl text-white">
            <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              {isTours ? 'Cultural Heritage' : 'Adventure Expeditions'}
            </span>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
                Our Curated Packages
              </h1>
              <p className="mt-3 text-base text-white/85 md:text-lg text-pretty">
                {isTours
                  ? 'Guided treks, monastery stays, and curated heritage circuits.'
                  : 'White-water rafting, paragliding, and high-altitude Himalayan climbing.'}
              </p>
            </div>
          </section>

          <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
            {/* Category Tabs + Currency Toggle */}
            <div className="flex flex-col gap-4 border-b border-sand pb-6 md:flex-row md:items-center md:justify-between">
              <Tabs.Root value={activeCategory} onValueChange={handleCategorySwitch}>
                <Tabs.List className="inline-flex rounded-lg border border-sand bg-white p-1 shadow-xs">
                  <Tabs.Tab
                    value="tours"
                    className={cn(
                      'inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer',
                      isTours ? 'bg-lapis text-white' : 'text-slate-ink hover:text-navy'
                    )}
                  >
                    <Map className="size-4" aria-hidden="true" />
                    Tours &amp; Treks
                  </Tabs.Tab>
                  <Tabs.Tab
                    value="adventures"
                    className={cn(
                      'inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer',
                      !isTours ? 'bg-lapis text-white' : 'text-slate-ink hover:text-navy'
                    )}
                  >
                    <Activity className="size-4" aria-hidden="true" />
                    Adventure Sports
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.Root>

              <div className="flex items-center justify-between gap-4 md:justify-end">
                {!loading && (
                  <span className="text-sm font-medium text-muted-ink tabular-nums">
                    {count}{' '}
                    {isTours
                      ? count === 1
                        ? 'itinerary'
                        : 'itineraries'
                      : count === 1
                        ? 'activity'
                        : 'activities'}{' '}
                    found
                  </span>
                )}

                <div
                  className="inline-flex rounded-lg border border-sand bg-white p-1 shadow-xs"
                  role="group"
                  aria-label="Select currency"
                >
                  {['USD', 'NPR'].map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => currency !== curr && toggleCurrency()}
                      className={cn(
                        'rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer tabular-nums',
                        currency === curr
                          ? 'bg-lapis text-white'
                          : 'text-slate-ink hover:text-navy'
                      )}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Search & Filters */}
            <div className="mt-6 space-y-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="relative w-full md:max-w-sm">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-ink"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    aria-label={
                      isTours
                        ? 'Search tours by destination or title'
                        : 'Search adventure activities'
                    }
                    className="w-full rounded-lg border border-sand bg-white py-2.5 pr-4 pl-10 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                    placeholder={
                      isTours ? 'Search destinations or titles...' : 'Search activities...'
                    }
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                {!isTours && (
                  <div className="flex flex-wrap gap-2">
                    {adventureFilterOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAdventureFilter(opt)}
                        className={cn(
                          'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer',
                          adventureFilter === opt
                            ? 'border-lapis bg-lapis text-white'
                            : 'border-sand bg-white text-slate-ink hover:border-lapis hover:text-lapis'
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isTours && (
                <div className="space-y-3">
                  <div className="flex flex-col items-stretch gap-3 rounded-xl border border-sand bg-white p-4 shadow-xs md:flex-row md:items-center">
                    <div className="flex items-center justify-between gap-2 md:mr-2">
                      <div className="flex items-center gap-2 text-navy">
                        <Filter className="size-4 text-lapis" aria-hidden="true" />
                        <span className="text-sm font-semibold">Filters</span>
                      </div>
                      {tourQueryStr !== '' && (
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="text-xs font-semibold text-crimson hover:underline cursor-pointer"
                        >
                          Clear All
                        </button>
                      )}
                    </div>

                    <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <select
                        aria-label="Filter by destination"
                        value={searchParams.get('destination') || ''}
                        onChange={(e) => updateFilter('destination', e.target.value)}
                        className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      >
                        <option value="">All Destinations</option>
                        <option value="Nepal">Nepal</option>
                        <option value="Tibet">Tibet</option>
                        <option value="India">India</option>
                      </select>

                      <select
                        aria-label="Filter by experience theme"
                        value={searchParams.get('experienceTheme') || ''}
                        onChange={(e) => updateFilter('experienceTheme', e.target.value)}
                        className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      >
                        <option value="">All Themes</option>
                        <option value="Adventure & Active">Adventure &amp; Active</option>
                        <option value="Nature & Discovery">Nature &amp; Discovery</option>
                        <option value="Culture & Lifestyle">Culture &amp; Lifestyle</option>
                        <option value="Leisure & Scenic">Leisure &amp; Scenic</option>
                      </select>

                      <select
                        aria-label="Filter by travel style"
                        value={searchParams.get('travelStyle') || ''}
                        onChange={(e) => updateFilter('travelStyle', e.target.value)}
                        className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      >
                        <option value="">All Styles</option>
                        <option value="Family">Family</option>
                        <option value="Group">Group</option>
                        <option value="Solo">Solo</option>
                        <option value="Couples">Couples</option>
                        <option value="Honeymoon">Honeymoon</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Tailor-Made">Tailor-Made</option>
                      </select>

                      <select
                        aria-label="Filter by season"
                        value={searchParams.get('season') || ''}
                        onChange={(e) => updateFilter('season', e.target.value)}
                        className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      >
                        <option value="">All Seasons</option>
                        <option value="Spring">Spring</option>
                        <option value="Summer">Summer</option>
                        <option value="Fall">Fall</option>
                        <option value="Winter">Winter</option>
                      </select>
                    </div>
                  </div>

                  {(searchParams.get('subTheme') || searchParams.get('location')) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {searchParams.get('subTheme') && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3 py-1 text-xs font-semibold text-navy">
                          Sub-Theme: {searchParams.get('subTheme')}
                          <button
                            type="button"
                            aria-label="Remove sub-theme filter"
                            onClick={() => updateFilter('subTheme', '')}
                            className="inline-flex size-4 items-center justify-center rounded-full text-muted-ink hover:text-navy cursor-pointer"
                          >
                            <X className="size-3" aria-hidden="true" />
                          </button>
                        </span>
                      )}
                      {searchParams.get('location') && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3 py-1 text-xs font-semibold text-navy">
                          Location: {searchParams.get('location')}
                          <button
                            type="button"
                            aria-label="Remove location filter"
                            onClick={() => updateFilter('location', '')}
                            className="inline-flex size-4 items-center justify-center rounded-full text-muted-ink hover:text-navy cursor-pointer"
                          >
                            <X className="size-3" aria-hidden="true" />
                          </button>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Grid Output */}
            <div className="mt-10 pb-12">
              {loading && <CardGridSkeleton count={8} />}

              {error && (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-crimson/30 bg-white p-8 text-crimson">
                  <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold">{error}</span>
                </div>
              )}

              {!loading && !error && count === 0 && (
                <div className="rounded-xl border border-dashed border-sand bg-white p-14 text-center">
                  <Search className="mx-auto mb-3 size-10 text-muted-ink/60" aria-hidden="true" />
                  <p className="text-base font-medium text-navy text-pretty">
                    No {isTours ? 'tours' : 'adventures'} match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-lg bg-lapis px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {!loading &&
                !error &&
                count > 0 &&
                (isTours ? (
                  (() => {
                    const grouped = filteredTours.reduce((acc, tour) => {
                      const country =
                        tour.destination || tour.country || 'Other Destinations';
                      if (!acc[country]) acc[country] = [];
                      acc[country].push(tour);
                      return acc;
                    }, {});

                    const ORDER = ['Nepal', 'Tibet', 'India'];
                    const sortedEntries = Object.entries(grouped).sort(([a], [b]) => {
                      const ai = ORDER.indexOf(a);
                      const bi = ORDER.indexOf(b);
                      if (ai !== -1 && bi !== -1) return ai - bi;
                      if (ai !== -1) return -1;
                      if (bi !== -1) return 1;
                      return a.localeCompare(b);
                    });

                    return sortedEntries.map(([country, countryTours]) => (
                      <section key={country} className="mb-14 last:mb-0">
                        <div className="mb-6 flex items-center gap-3.5 border-b border-sand pb-3">
                            <span className="rounded-md bg-lapis/10 px-2.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                              {country.slice(0, 2).toUpperCase()}
                            </span>
                            <div>
                                <h2 className="font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                  {country}
                                </h2>
                                  <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                    {countryTours.length}{' '}
                                    {countryTours.length === 1 ? 'Journey' : 'Journeys'} Available
                                  </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                              {countryTours.map((tour, i) => (
                                <TourCard key={tour._id || tour.id} tour={tour} index={i + 1} />
                              ))}
                            </div>
                          </section>
                          ));
              })()
                          ) : (
                          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {filteredAdventures.map((adv, i) => (
                              <AdventureCard key={adv._id} adventure={adv} index={i + 1} />
                            ))}
                          </div>
            ))}
                        </div>
                      </main>
    </div>
            );
}

            export default Packages;
