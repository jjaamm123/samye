import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Accordion } from '@base-ui/react/accordion';
import {
  MapPin,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Heart,
  Mountain,
} from 'lucide-react';
import PriceDisplay from './PriceDisplay';
import LeadCaptureModal from './LeadCaptureModal';
import HeroCarousel from './HeroCarousel';
import StickyTabNav from './StickyTabNav';
import Navbar from './Navbar';
import { DetailsPageSkeleton } from './ui/Skeleton';
import { LightboxDialog } from './ui/LightboxDialog';
import { cn } from '../lib/cn';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December', 'Flexible',
];

const SECTION_TABS = [
  { id: 'section-overview', label: 'Overview' },
  { id: 'section-itinerary', label: 'Itinerary' },
  { id: 'section-map', label: 'Route Map' },
  { id: 'section-gallery', label: 'Gallery' },
  { id: 'section-enquire', label: 'Enquire' },
];

const LEVEL_COLORS = {
  Easy: 'text-emerald-400',
  Moderate: 'text-amber-400',
  Challenging: 'text-orange-400',
  Intense: 'text-orange-400',
  Hard: 'text-red-400',
  Extreme: 'text-red-400',
};

/**
 * Shared editorial detail layout for TourDetails and AdventureDetails.
 */
export default function ExperienceDetailsView({
  itemType,
  endpoint,
  id,
  notFoundTitle,
  errorTitle,
  notFoundCopy,
  backTo,
  backLabel,
  renderSidebarPrice,
}) {
  const galleryRef = useRef(null);

  const [rawData, setRawData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    travelMonth: 'Flexible',
    groupSize: '2',
    budgetRange: 'Standard',
  });
  const [inquiryStatus, setInquiryStatus] = useState(null);

  const item = Array.isArray(rawData) ? rawData[0] : rawData;

  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${import.meta.env.VITE_API_URL}${endpoint}/${id}`)
      .then((r) => {
        if (cancelled) return;
        setRawData(r.data);
        setLoading(false);
        const resolved = Array.isArray(r.data) ? r.data[0] : r.data;
        if (resolved) {
          const subjectPrefix =
            itemType === 'adventure' ? 'Enquiry about Adventure' : 'Enquiry about';
          setInquiryData((f) => ({
            ...f,
            subject: `${subjectPrefix}: ${resolved.title}`,
          }));
          try {
            const saved = JSON.parse(localStorage.getItem('samye_wishlist') || '[]');
            setIsWishlisted(saved.includes(resolved._id));
          } catch {
            setIsWishlisted(false);
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(`Could not load ${itemType} details.`);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint, id, itemType]);

  const scrollGallery = (direction) => {
    if (!galleryRef.current) return;
    const { current } = galleryRef;
    const scrollAmount =
      direction === 'left' ? -current.offsetWidth / 2 : current.offsetWidth / 2;
    current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const scrollToEnquire = useCallback(() => {
    const el = document.getElementById('section-enquire');
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }, []);

  const toggleWishlist = () => {
    if (!item?._id) return;
    try {
      const saved = JSON.parse(localStorage.getItem('samye_wishlist') || '[]');
      const next = saved.includes(item._id)
        ? saved.filter((savedId) => savedId !== item._id)
        : [...saved, item._id];
      localStorage.setItem('samye_wishlist', JSON.stringify(next));
      setIsWishlisted(next.includes(item._id));
    } catch {
      // ignore storage errors
    }
  };

  const handleInquiryChange = (e) =>
    setInquiryData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!item?._id) return;
    axios
      .post(`${import.meta.env.VITE_API_URL}/api/inquiries`, {
        ...inquiryData,
        relatedTour: item._id,
      })
      .then(() => {
        setInquiryStatus('success');
        setInquiryData((f) => ({ ...f, name: '', email: '', message: '' }));
        setTimeout(() => setInquiryStatus(null), 6000);
      })
      .catch(() => setInquiryStatus('error'));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <DetailsPageSkeleton />
      </>
    );
  }

  if (error || !item || Object.keys(item).length === 0) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-cream px-6 text-center">
        <Navbar />
        <Mountain className="mb-4 size-12 text-lapis" strokeWidth={1.5} aria-hidden="true" />
          <h1 className="font-serif text-3xl font-normal tracking-tight text-navy text-balance">
            {error ? errorTitle : notFoundTitle}
          </h1>
          <p className="mt-3 max-w-md text-sm text-slate-ink text-pretty">
            {error || notFoundCopy}
          </p>
          <Link
            to={backTo}
            className="mt-6 rounded-lg bg-lapis px-6 py-3 text-sm font-semibold text-white no-underline transition-colors duration-150 hover:bg-lapis-hover"
          >
            {backLabel}
          </Link>
      </div>
    );
  }

  const gallery =
    item.galleryImages?.length > 0
      ? item.galleryImages
      : [item.cardImage, item.heroImage].filter(Boolean);

  const routeStops = (() => {
    const stops = [];
    const primaryLoc =
      itemType === 'adventure'
        ? item.location || item.destination
        : item.destination;
    if (primaryLoc) stops.push(primaryLoc);
    const itinTitles =
      item.itinerary?.slice(0, 4)?.map((d) => d?.title)?.filter(Boolean) || [];
    return stops.concat(itinTitles).slice(0, 5);
  })();

  const levelValue = itemType === 'adventure' ? item.intensity : item.difficulty;
  const levelLabel = itemType === 'adventure' ? 'Intensity' : 'Difficulty';
  const isPOR =
    (item.price &&
      typeof item.price === 'object' &&
      item.price.displayType === 'por') ||
    item.priceDisplayType === 'POR';

  const styleTags =
    itemType === 'adventure'
      ? [item.sportType, item.intensity, item.location].filter(Boolean)
      : [
        ...(item.experienceTheme || []),
        ...(item.subTheme || []),
        ...(item.travelStyle || []),
      ].filter(Boolean);

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Split Editorial Hero */}
      <section className="grid min-h-[82dvh] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-navy px-6 pt-28 pb-12 text-white md:px-14 lg:px-16">
            <div className="mb-4 flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              <span className="inline-block h-px w-6 bg-gold" aria-hidden="true" />
              <span>
                {itemType === 'adventure'
                  ? item.location || item.destination || 'Nepal'
                  : item.destination || 'Nepal'}
              </span>
            </div>

              <h1 className="font-serif text-3xl font-normal tracking-tight leading-tight text-white md:text-5xl text-balance">
                {item.title}
              </h1>

              {item.description && (
                <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 text-pretty">
                  {item.description.slice(0, 220)}
                  {item.description.length > 220 ? '…' : ''}
                </p>
              )}

              {routeStops.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-white/80">
                    {routeStops.map((stop, i) => (
                      <span key={`${stop}-${i}`} className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3 text-gold" aria-hidden="true" />
                        <span>{stop}</span>
                        {i < routeStops.length - 1 && (
                          <ArrowRight className="mx-1 size-3 text-white/40" aria-hidden="true" />
                        )}
                      </span>
                    ))}
                  </div>
          )}

                  <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6">
                    {item.duration && (
                      <div>
                          <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                            Duration
                          </span>
                            <span className="mt-1 inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-white tabular-nums">
                              <Clock className="size-3.5 text-white/60" aria-hidden="true" />
                              {item.duration}
                            </span>
                          </div>
            )}

                          {levelValue && (
                            <div>
                                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                                  {levelLabel}
                                </span>
                                <span
                                  className={cn(
                                    'mt-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em]',
                                    LEVEL_COLORS[levelValue] || 'text-white'
                                  )}
                                >
                                  {levelValue}
                                </span>
                            </div>
                          )}

                          {itemType === 'adventure' && item.sportType && (
              <div>
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                  Sport
                </span>
                <span className="mt-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                  {item.sportType}
                </span>
              </div>
            )}

            {itemType === 'adventure' && (item.minimumAge || item.minAge) && (
              <div>
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                  Min Age
                </span>
                <span className="mt-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white tabular-nums">
                  {item.minimumAge ? `${item.minimumAge}+` : item.minAge}
                </span>
              </div>
            )}

            <div>
              <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                {isPOR ? 'Pricing' : 'Starting from'}
              </span>
              <span className="mt-0.5 block text-gold">
                <PriceDisplay price={item.price} size="md" />
              </span>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="ml-auto rounded-md border border-gold/50 px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold transition-colors duration-150 hover:bg-gold/15 cursor-pointer"
            >
              Download Itinerary
            </button>
          </div>
        </div>

        <HeroCarousel images={item.galleryImages || []} heroImage={item.heroImage} />
      </section>

                        <StickyTabNav tabs={SECTION_TABS} />

                        {/* Main Content & Sticky Sidebar */}
                        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-10 md:px-8 lg:grid-cols-12">
                          {/* Left Main Content */}
                          <div className="order-last space-y-10 lg:order-first lg:col-span-8">
                            <section id="section-overview" className="scroll-mt-32">
                                <h2 className="mb-4 border-b border-sand pb-3 font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                  Overview
                                </h2>
                                <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-ink text-pretty">
                                  {item.description}
                                </p>
                            </section>

                            {item.itinerary?.length > 0 && (
                              <section id="section-itinerary" className="scroll-mt-32">
                                <div className="mb-5 flex items-baseline justify-between border-b border-sand pb-3">
                                    <h2 className="font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                      Itinerary
                                    </h2>
                                      <span className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                        {item.itinerary.length}{' '}
                                        {itemType === 'adventure'
                                          ? item.itinerary.length === 1
                                            ? 'Phase'
                                            : 'Phases'
                                          : item.itinerary.length === 1
                                            ? 'Day'
                                            : 'Days'}
                                      </span>
                                    </div>

                                    <Accordion.Root defaultValue={[0]} className="space-y-3">
                                      {item.itinerary.map((day, idx) => {
                                        if (!day) return null;
                                        return (
                                          <Accordion.Item
                                            key={day._id || idx}
                                            value={idx}
                                            className="overflow-hidden rounded-xl border border-sand bg-white shadow-xs"
                                          >
                                            <Accordion.Header className="m-0">
                                              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer">
                                                <div className="flex items-center gap-4 min-w-0">
                                                    <span className="shrink-0 rounded-md bg-lapis/10 px-2.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis tabular-nums">
                                                      {itemType === 'adventure' ? 'Phase' : 'Day'}{' '}
                                                      {day.day || idx + 1}
                                                    </span>
                                                      <span className="font-serif text-lg font-normal text-navy truncate">
                                                        {day.title}
                                                      </span>
                                                    </div>
                                                    <ChevronDown
                                                      className="size-5 shrink-0 text-muted-ink transition-transform duration-150 group-data-[panel-open]:rotate-180 group-data-[panel-open]:text-lapis"
                                                      aria-hidden="true"
                                                    />
                                                  </Accordion.Trigger>
                                                </Accordion.Header>
                                                <Accordion.Panel className="border-t border-sand/70 bg-ivory/60 px-5 py-4 text-sm leading-relaxed text-slate-ink">
                                                  <p className="whitespace-pre-wrap text-pretty">
                                                    {day.description ||
                                                      (itemType === 'adventure'
                                                        ? 'No additional detail for this phase.'
                                                        : 'No additional detail for this day.')}
                                                  </p>
                                                </Accordion.Panel>
                                              </Accordion.Item>
                                              );
                })}
                                            </Accordion.Root>
                                          </section>
                                        )
                                      }

          {(item.location || item.destination) && (
                                          <section id="section-map" className="scroll-mt-32">
                                              <h2 className="mb-4 border-b border-sand pb-3 font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                                Route Map
                                              </h2>
                                              <div className="h-72 w-full overflow-hidden rounded-xl border border-sand bg-white shadow-xs sm:h-80 lg:h-96">
                                                <iframe
                                                  title={`${item.title} route map`}
                                                  className="size-full border-0"
                                                  loading="lazy"
                                                  allowFullScreen
                                                  referrerPolicy="no-referrer-when-downgrade"
                                                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                                    item.location || item.destination || 'Nepal'
                                                  )}&t=&z=10&ie=UTF8&iwloc=&output=embed`}
                                                />
                                              </div>
                                          </section>
                                        )}

                                      {(item.included?.length > 0 || item.excluded?.length > 0) && (
                                        <section>
                                            <h2 className="mb-4 border-b border-sand pb-3 font-serif text-2xl font-normal text-navy md:text-3xl text-balance">
                                              Good to Know
                                            </h2>
                                            <div className="grid grid-cols-1 gap-8 rounded-xl border border-sand bg-white p-6 shadow-xs sm:grid-cols-2">
                                              {item.included?.length > 0 && (
                                                <div>
                                                    <h3 className="mb-4 font-serif text-lg font-normal text-navy">
                                                      Included
                                                    </h3>
                                                    <ul className="m-0 list-none space-y-2.5 p-0">
                                                      {item.included.map((inc, i) =>
                                                        inc ? (
                                                          <li key={`${inc}-${i}`} className="flex items-start gap-2.5 text-sm text-slate-ink">
                                                            <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                                                            <span className="text-pretty">{inc}</span>
                                                          </li>
                                                        ) : null
                                                      )}
                                                    </ul>
                                                </div>
                                              )}
                                              {item.excluded?.length > 0 && (
                                                <div>
                                                    <h3 className="mb-4 font-serif text-lg font-normal text-navy">
                                                      Not Included
                                                    </h3>
                                                    <ul className="m-0 list-none space-y-2.5 p-0">
                                                      {item.excluded.map((exc, i) =>
                                                        exc ? (
                                                          <li key={`${exc}-${i}`} className="flex items-start gap-2.5 text-sm text-slate-ink">
                                                            <X className="mt-0.5 size-4 shrink-0 text-crimson" aria-hidden="true" />
                                                            <span className="text-pretty">{exc}</span>
                                                          </li>
                                                        ) : null
                                                      )}
                                                    </ul>
                                                </div>
                                              )}
                                            </div>
                                        </section>
                                      )}
                                    </div>

                                    {/* Sticky Sidebar */}
                                    <aside className="order-first space-y-5 lg:sticky lg:top-24 lg:order-last lg:col-span-4">
                                      <div className="rounded-xl border border-sand bg-white p-6 shadow-sm">
                                          <span className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                                            At a Glance
                                          </span>
                                          <h3 className="font-serif text-2xl font-normal text-navy text-balance">
                                            {item.title}
                                          </h3>

                                          <div className="mt-4 mb-6 border-y border-sand py-4">
                                            {renderSidebarPrice(item, isPOR)}
                                          </div>

                                          <div className="flex gap-3">
                                            <button
                                              type="button"
                                              onClick={scrollToEnquire}
                                              className="flex-1 rounded-lg bg-lapis py-3 text-center text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
                                            >
                                              Enquire Now
                                            </button>
                                            <button
                                              type="button"
                                              onClick={toggleWishlist}
                                              aria-label={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
                                              aria-pressed={isWishlisted}
                                              className={cn(
                                                'inline-flex size-12 shrink-0 items-center justify-center rounded-lg border bg-white transition-colors duration-150 cursor-pointer',
                                                isWishlisted
                                                  ? 'border-crimson text-crimson bg-red-50/40'
                                                  : 'border-sand text-lapis hover:border-lapis hover:bg-ivory'
                                              )}
                                            >
                                              <Heart
                                                className={cn('size-5', isWishlisted && 'fill-current')}
                                                aria-hidden="true"
                                              />
                                            </button>
                                          </div>
                                      </div>

                                      {styleTags.length > 0 && (
                                        <div className="rounded-xl border border-sand bg-white p-6 shadow-sm">
                                            <h4 className="mb-4 border-b border-sand pb-3 font-serif text-lg font-normal text-navy">
                                              Experience Style
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                              {styleTags.map((tag, i) => (
                                                <span
                                                  key={`${tag}-${i}`}
                                                  className="rounded-md border border-sand bg-ivory px-3 py-1 text-xs font-semibold text-navy"
                                                >
                                                  {tag}
                                                </span>
                                              ))}
                                            </div>
                                        </div>
                                      )}
                                    </aside>
                                </div>

                                {/* Gallery Strip */}
                                {gallery.length > 0 && (
                                  <section
                                    id="section-gallery"
                                    className="mx-auto max-w-7xl scroll-mt-32 border-t border-sand px-4 py-14 md:px-8"
                                  >
                                    <div className="mb-8 text-center">
                                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                                          Visual Story
                                        </span>
                                          <h2 className="mt-1.5 font-serif text-3xl font-normal text-navy text-balance">
                                            {itemType === 'adventure' ? 'Adventure Gallery' : 'Tour Gallery'}
                                          </h2>
                                        </div>

                                        <div className="relative">
                                          <div
                                            ref={galleryRef}
                                            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth"
                                          >
                                            {gallery.map((img, i) => (
                                              <button
                                                key={`${img}-${i}`}
                                                type="button"
                                                aria-label={`Open gallery image ${i + 1}`}
                                                onClick={() => setLightboxIndex(i)}
                                                className="group relative flex-none w-[85%] snap-center overflow-hidden rounded-xl border border-sand bg-white shadow-xs sm:w-[55%] md:w-[42%] lg:w-[32%] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                              >
                                                <img
                                                  src={img}
                                                  alt={`${item.title} gallery ${i + 1}`}
                                                  loading="lazy"
                                                  className="h-64 w-full object-cover sm:h-72"
                                                />
                                                <span className="absolute right-3 bottom-3 rounded-md bg-navy/85 px-3 py-1 text-xs font-semibold text-white opacity-90 transition-opacity duration-150 group-hover:opacity-100">
                                                  View
                                                </span>
                                              </button>
                                            ))}
                                          </div>

                                          {gallery.length > 1 && (
                                            <>
                                              <button
                                                type="button"
                                                aria-label="Scroll gallery left"
                                                onClick={() => scrollGallery('left')}
                                                className="hidden md:inline-flex absolute top-1/2 left-3 z-10 size-10 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white text-navy shadow-md transition-colors duration-150 hover:border-lapis hover:bg-lapis hover:text-white cursor-pointer"
                                              >
                                                <ChevronLeft className="size-5" aria-hidden="true" />
                                              </button>
                                              <button
                                                type="button"
                                                aria-label="Scroll gallery right"
                                                onClick={() => scrollGallery('right')}
                                                className="hidden md:inline-flex absolute top-1/2 right-3 z-10 size-10 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white text-navy shadow-md transition-colors duration-150 hover:border-lapis hover:bg-lapis hover:text-white cursor-pointer"
                                              >
                                                <ChevronRight className="size-5" aria-hidden="true" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </section>
      )}

                                      {/* Enquiry Form */}
                                      <section
                                        id="section-enquire"
                                        className="mx-auto max-w-3xl scroll-mt-32 px-4 py-12 md:py-16"
                                      >
                                        <div className="mb-8 text-center">
                                            <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                                              Start Planning
                                            </span>
                                              <h2 className="mt-1.5 font-serif text-3xl font-normal text-navy text-balance">
                                                Enquire About This {itemType === 'adventure' ? 'Adventure' : 'Tour'}
                                              </h2>
                                              <p className="mt-2.5 text-sm text-slate-ink text-pretty">
                                                Our travel experts respond within 24 hours with a personalised proposal.
                                              </p>
                                            </div>

                                            <div className="rounded-xl border border-sand bg-white p-6 shadow-sm sm:p-8">
                                              <form onSubmit={handleInquirySubmit} className="space-y-5">
                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                  <div>
                                                      <label htmlFor="inq-name" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                        Your Name
                                                      </label>
                                                      <input
                                                        id="inq-name"
                                                        name="name"
                                                        value={inquiryData.name}
                                                        onChange={handleInquiryChange}
                                                        required
                                                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                      />
                                                  </div>
                                                  <div>
                                                      <label htmlFor="inq-email" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                        Your Email
                                                      </label>
                                                      <input
                                                        id="inq-email"
                                                        type="email"
                                                        name="email"
                                                        value={inquiryData.email}
                                                        onChange={handleInquiryChange}
                                                        required
                                                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                      />
                                                  </div>
                                                </div>

                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                                  <div>
                                                      <label htmlFor="inq-month" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                        Travel Month
                                                      </label>
                                                      <select
                                                        id="inq-month"
                                                        name="travelMonth"
                                                        value={inquiryData.travelMonth}
                                                        onChange={handleInquiryChange}
                                                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                      >
                                                        {MONTHS.map((m) => (
                                                          <option key={m}>{m}</option>
                                                        ))}
                                                      </select>
                                                  </div>
                                                  <div>
                                                      <label htmlFor="inq-group" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                        Group Size
                                                      </label>
                                                      <select
                                                        id="inq-group"
                                                        name="groupSize"
                                                        value={inquiryData.groupSize}
                                                        onChange={handleInquiryChange}
                                                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                      >
                                                        <option value="1">Solo (1)</option>
                                                        <option value="2">Couple (2)</option>
                                                        <option value="3-5">Small Group (3–5)</option>
                                                        <option value="6+">Large Group (6+)</option>
                                                      </select>
                                                  </div>
                                                  <div>
                                                      <label htmlFor="inq-budget" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                        Budget Range
                                                      </label>
                                                      <select
                                                        id="inq-budget"
                                                        name="budgetRange"
                                                        value={inquiryData.budgetRange}
                                                        onChange={handleInquiryChange}
                                                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                      >
                                                        <option>Standard</option>
                                                        <option>Premium</option>
                                                        <option>Luxury</option>
                                                      </select>
                                                  </div>
                                                </div>

                                                <div>
                                                    <label htmlFor="inq-message" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                                      Message
                                                    </label>
                                                    <textarea
                                                      id="inq-message"
                                                      name="message"
                                                      value={inquiryData.message}
                                                      onChange={handleInquiryChange}
                                                      placeholder={`Hi Samye Travels, I'm interested in ${item.title}. I'd love to know more about dates, group sizes, and customisations...`}
                                                      rows={4}
                                                      className="w-full resize-y rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                                                    />
                                                </div>

                                                {inquiryStatus === 'success' && (
                                                  <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
                                                    <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                                                    Enquiry sent! We will get back to you within 24 hours.
                                                  </div>
                                                )}
                                                {inquiryStatus === 'error' && (
                                                  <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
                                                    <X className="size-4 shrink-0 text-crimson" aria-hidden="true" />
                                                    Something went wrong. Please try again or visit our Contact page.
                                                  </div>
                                                )}

                                                <button
                                                  type="submit"
                                                  className="w-full rounded-lg bg-lapis py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
                                                >
                                                  Send Enquiry →
                                                </button>
                                              </form>
                                            </div>
                                          </section>

                                          <LightboxDialog
                                            items={gallery}
                                            activeIndex={lightboxIndex}
                                            onClose={() => setLightboxIndex(null)}
                                            onChangeIndex={setLightboxIndex}
                                          />

                                          {modalOpen && (
                                            <LeadCaptureModal
                                              tour={itemType === 'tour' ? item : undefined}
                                              adventure={itemType === 'adventure' ? item : undefined}
                                              itemType={itemType}
                                              onClose={() => setModalOpen(false)}
                                            />
                                          )}
                                        </div>
                                        );
}
