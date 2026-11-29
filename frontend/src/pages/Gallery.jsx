import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Tabs } from '@base-ui/react/tabs';
import { MapPin, ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import { CardGridSkeleton } from '../components/ui/Skeleton';
import { LightboxDialog } from '../components/ui/LightboxDialog';
import { cn } from '../lib/cn';

function Gallery() {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Scenic Views');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/gallery`)
      .then((r) => {
        const data = r.data;
        const arr = Array.isArray(data)
          ? data
          : Array.isArray(data?.gallery)
            ? data.gallery
            : Array.isArray(data?.data)
              ? data.data
              : [];
        setGalleryItems(arr);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load gallery media.');
        setLoading(false);
      });
  }, []);

  const safeItems = Array.isArray(galleryItems) ? galleryItems : [];

  const grouped = safeItems.reduce((acc, item) => {
    const country = item.country || 'Nepal';
    const location = item.location || 'Other';
    if (!acc[country]) acc[country] = {};
    if (!acc[country][location]) acc[country][location] = [];
    acc[country][location].push(item);
    return acc;
  }, {});

  const countries = Object.keys(grouped);

  const subpageItems = selectedLocation
    ? safeItems.filter(
      (item) =>
        item.location === selectedLocation && item.category === activeCategory
    )
    : [];

  const lightboxPool = subpageItems.filter((i) => i.mediaType === 'image');

  const handleSelectLocation = (location) => {
    setActiveCategory('Scenic Views');
    setLightboxIndex(null);
    setSelectedLocation(location);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedLocation(null);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLightbox = (item) => {
    if (item.mediaType !== 'image') return;
    const idx = lightboxPool.findIndex((p) => p._id === item._id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const alternateCategory =
    activeCategory === 'Scenic Views' ? 'Customer Moments' : 'Scenic Views';

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Hero */}
      <section
        className="relative flex min-h-[44dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl text-white">
            <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Visual Journey
            </span>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
                Our Gallery
              </h1>
              <p className="mt-3 text-base text-white/85 md:text-lg text-pretty">
                Moments across the Himalayas. Explore mountain landscapes, expeditions, and traveler stories.
              </p>
            </div>
          </section>

          <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {loading && <CardGridSkeleton count={8} />}

            {error && (
              <div className="rounded-xl border border-crimson/30 bg-white p-10 text-center text-sm font-semibold text-crimson">
                {error}
              </div>
            )}

            {!loading && !error && safeItems.length === 0 && (
              <div className="rounded-xl border border-dashed border-sand bg-white p-14 text-center">
                <ImageIcon className="mx-auto mb-3 size-10 text-muted-ink/60" aria-hidden="true" />
                <p className="text-base font-medium text-navy text-pretty">
                  No gallery items yet. Explore our packages while new photos are curated.
                </p>
                <Link
                  to="/packages"
                  className="mt-5 inline-flex items-center rounded-lg bg-lapis px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors duration-150 hover:bg-lapis-hover"
                >
                  Explore Packages
                </Link>
              </div>
            )}

            {/* Main View: Country -> Location Folders */}
            {!selectedLocation && !loading && !error && safeItems.length > 0 && (
              <div className="space-y-14">
                {countries.map((country) => {
                  const locationMap = grouped[country];
                  const locationNames = Object.keys(locationMap);
                  const totalItems = Object.values(locationMap).reduce(
                    (sum, arr) => sum + arr.length,
                    0
                  );

                  return (
                    <section key={country}>
                      <div className="mb-6 flex items-center gap-3.5 border-b border-sand pb-3">
                          <span className="rounded-md bg-lapis/10 px-2.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                            {country.slice(0, 2).toUpperCase()}
                          </span>
                          <div>
                              <h2 className="font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                {country}
                              </h2>
                                <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                  {locationNames.length}{' '}
                                  {locationNames.length === 1 ? 'location' : 'locations'} ·{' '}
                                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                                </p>
                              </div>
                          </div>

                          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {locationNames.map((locationName) => {
                              const items = locationMap[locationName];
                              const coverUrl = (
                                items.find((i) => i.mediaType === 'image') || items[0]
                              )?.mediaUrl;

                              return (
                                <button
                                  key={locationName}
                                  type="button"
                                  onClick={() => handleSelectLocation(locationName)}
                                  className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white text-left shadow-sm transition-shadow duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer"
                                >
                                  <div className="aspect-[4/3] w-full overflow-hidden bg-sand/40">
                                    {coverUrl ? (
                                      <img
                                        src={coverUrl}
                                        alt={locationName}
                                        loading="lazy"
                                        className="size-full object-cover"
                                      />
                                    ) : (
                                      <div className="flex size-full items-center justify-center bg-ivory text-xs text-muted-ink">
                                        No preview
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex w-full items-center justify-between gap-3 p-4">
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                                          <MapPin className="size-3 shrink-0" aria-hidden="true" />
                                          <span className="truncate">{country}</span>
                                        </div>
                                          <h3 className="mt-0.5 truncate font-serif text-lg font-normal text-navy">
                                            {locationName}
                                          </h3>
                                            <p className="mt-0.5 font-sans text-xs uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                              {items.length} {items.length === 1 ? 'Item' : 'Items'}
                                            </p>
                                          </div>
                                          <ArrowRight
                                            className="size-4 shrink-0 text-muted-ink transition-colors duration-150 group-hover:text-lapis"
                                            aria-hidden="true"
                                          />
                                      </div>
                                    </button>
                                    );
                    })}
                                  </div>
                                </section>
                              );
                            })}
                          </div>
        )}

                          {/* Sublocation View */}
                          {selectedLocation && (
                            <div>
                              <button
                                type="button"
                                onClick={handleBack}
                                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-lapis transition-colors duration-150 hover:text-navy cursor-pointer"
                              >
                                <ArrowLeft className="size-4" aria-hidden="true" />
                                Back to All Destinations
                              </button>

                              <div className="mb-8 text-center">
                                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                                    Gallery
                                  </span>
                                    <h2 className="mt-1.5 font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
                                      {selectedLocation}
                                    </h2>
                                      <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                        {(() => {
                                          const locCount = safeItems.filter(
                                            (i) => i.location === selectedLocation
                                          ).length;
                                          return `${locCount} ${locCount === 1 ? 'item' : 'items'} in this location`;
                                        })()}
                                      </p>
                                    </div>

                                    <div className="mb-10 flex justify-center">
                                      <Tabs.Root
                                        value={activeCategory}
                                        onValueChange={(val) => {
                                          setActiveCategory(val);
                                          setLightboxIndex(null);
                                        }}
                                      >
                                        <Tabs.List className="inline-flex flex-wrap justify-center gap-2 rounded-xl border border-sand bg-white p-1.5 shadow-xs">
                                          {['Scenic Views', 'Customer Moments'].map((cat) => {
                                            const count = safeItems.filter(
                                              (i) => i.location === selectedLocation && i.category === cat
                                            ).length;
                                            const active = activeCategory === cat;
                                            return (
                                              <Tabs.Tab
                                                key={cat}
                                                value={cat}
                                                className={cn(
                                                  'rounded-lg px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer',
                                                  active
                                                    ? 'bg-lapis text-white'
                                                    : 'text-slate-ink hover:text-navy'
                                                )}
                                              >
                                                {cat}
                                                <span className="ml-1.5 text-xs opacity-80 tabular-nums">
                                                  ({count})
                                                </span>
                                              </Tabs.Tab>
                                            );
                                          })}
                                        </Tabs.List>
                                      </Tabs.Root>
                                    </div>

                                    {subpageItems.length === 0 && (
                                      <div className="rounded-xl border border-dashed border-sand bg-white p-12 text-center">
                                        <p className="text-base font-medium text-navy text-pretty">
                                          No media in {activeCategory} yet.
                                        </p>
                                        <button
                                          type="button"
                                          onClick={() => setActiveCategory(alternateCategory)}
                                          className="mt-4 rounded-lg bg-lapis px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
                                        >
                                          View {alternateCategory}
                                        </button>
                                      </div>
                                    )}

                                    {subpageItems.length > 0 && (
                                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {subpageItems.map((item) =>
                                          item.mediaType === 'image' ? (
                                            <button
                                              key={item._id}
                                              type="button"
                                              onClick={() => openLightbox(item)}
                                              aria-label={`View ${item.title}`}
                                              className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white text-left shadow-sm transition-shadow duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer"
                                            >
                                              <div className="aspect-square w-full overflow-hidden bg-sand/40">
                                                <img
                                                  src={item.mediaUrl}
                                                  alt={item.title}
                                                  loading="lazy"
                                                  className="size-full object-cover"
                                                />
                                              </div>
                                              <div className="w-full p-4">
                                                  <p className="truncate font-serif text-base font-normal text-navy">
                                                    {item.title}
                                                  </p>
                                                  <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-ink">
                                                    <MapPin className="size-3 shrink-0 text-lapis" aria-hidden="true" />
                                                    <span className="truncate">{item.location}</span>
                                                  </p>
                                              </div>
                                            </button>
                                          ) : (
                                            <div
                                              key={item._id}
                                              className="flex flex-col overflow-hidden rounded-xl border border-sand bg-white shadow-sm"
                                            >
                                              <video
                                                src={item.mediaUrl}
                                                controls
                                                className="aspect-square w-full bg-navy object-cover"
                                              />
                                              <div className="p-4">
                                                  <p className="truncate font-serif text-base font-normal text-navy">
                                                    {item.title}
                                                  </p>
                                                  <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-ink">
                                                    <MapPin className="size-3 shrink-0 text-lapis" aria-hidden="true" />
                                                    <span className="truncate">{item.location}</span>
                                                  </p>
                                              </div>
                                            </div>
                                          )
                                        )}
                                      </div>
                                    )}
                                  </div>
        )}
                                </main>

                                <LightboxDialog
                                  items={lightboxPool}
                                  activeIndex={lightboxIndex}
                                  onClose={() => setLightboxIndex(null)}
                                  onChangeIndex={setLightboxIndex}
                                />
                              </div>
                              );
}

                              export default Gallery;
