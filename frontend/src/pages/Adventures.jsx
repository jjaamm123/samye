import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import AdventureCard from '../components/AdventureCard';
import { CardGridSkeleton } from '../components/ui/Skeleton';
import { ResetCycleIcon } from '../components/ui/CtaIcons';
import { cn } from '../lib/cn';

function Adventures() {
  const [adventures, setAdventures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/adventures`)
      .then((res) => {
        setAdventures(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch Error:', err);
        setError('Could not load adventure packages.');
        setLoading(false);
      });
  }, []);

  const sportTypes = [
    'All',
    ...new Set(adventures.map((a) => a.sportType).filter(Boolean)),
  ];

  const filteredAdventures = adventures.filter((a) => {
    const matchesSearch =
      !searchQuery ||
      a.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.sportType?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'All' || a.sportType === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      <section
        className="relative flex min-h-[42dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-12 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 text-white">
          <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
            Adrenaline &amp; Thrill
          </span>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
            Adventure Sports
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-8 flex flex-col gap-4 border-b border-sand pb-5 md:flex-row md:items-center">
          <input
            type="text"
            aria-label="Search adventures by name, sport, or location"
            className="flex-1 rounded-lg border border-sand bg-ivory px-4 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            placeholder="Search adventures by name, sport, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {sportTypes.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-xs font-bold transition-colors duration-150 cursor-pointer',
                  activeTab === tab
                    ? 'border-royal bg-royal text-white'
                    : 'border-sand bg-ivory text-slate-ink hover:border-royal hover:text-royal'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <CardGridSkeleton
            count={6}
            variant="portrait"
            columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          />
        )}
        {error && (
          <p className="rounded-xl border border-crimson/30 bg-ivory p-8 text-center text-sm font-semibold text-crimson">
            {error}
          </p>
        )}
        {!loading && !error && filteredAdventures.length === 0 && (
          <div className="rounded-xl border border-dashed border-sand bg-ivory p-12 text-center">
            <p className="text-sm text-slate-ink">
              No adventures match your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('All');
              }}
              className="cta-brand mt-4 inline-flex items-center gap-2 rounded-md px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              <ResetCycleIcon className="size-5 shrink-0" />
              Reset Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredAdventures.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAdventures.map((adv, i) => (
                <AdventureCard key={adv._id} adventure={adv} index={i + 1} />
              ))}
            </div>
            )}
          </main>
        </div>
  );
}

export default Adventures;
