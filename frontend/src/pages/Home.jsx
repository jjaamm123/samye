import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {
  MapPin,
  Calendar,
  Compass,
  Clock,
  Map,
  Tag,
  Navigation as NavIcon,
  Shield,
  Plane,
  Leaf,
  ArrowRight,
  Sparkles,
  Send,
  Star,
  Mountain,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '../components/ui/Dialog';

const STATS = [
  { number: '500+', label: 'Expeditions Completed' },
  { number: '15+', label: 'Years of Expertise' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '3', label: 'Operating Regions' },
  { number: '120+', label: 'Expert Local Guides' },
  { number: '4.9/5', label: 'Average Trip Rating' },
];

const JOURNEYS = [
  {
    to: '/packages',
    eyebrow: 'Cultural Heritage',
    title: 'Tour Packages',
    description:
      'Guided treks to Everest Base Camp, sacred monastery stays in Tibet, and temple circuits across India.',
    cta: 'View Itineraries',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    meta: [
      { icon: MapPin, text: 'Nepal · Tibet · India' },
      { icon: Calendar, text: '5–21 Days' },
    ],
  },
  {
    to: '/packages?category=adventures',
    eyebrow: 'High Altitude',
    title: 'Adventure Sports',
    description:
      'White-water rafting, paragliding over Pokhara, bungee jumps, zip-lines, and Himalayan climbing expeditions.',
    cta: 'View Activities',
    image:
      'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=80',
    meta: [
      { icon: Compass, text: 'Nepal · India' },
      { icon: Clock, text: 'Half-day – 3 Days' },
    ],
  },
  {
    to: '/custom-tour',
    eyebrow: 'Bespoke',
    title: 'Tailored Itineraries',
    description:
      'Combine tours and adventure sports into a personalized itinerary blueprint with transit planning and custom expert proposals.',
    cta: 'Start Builder',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    meta: [
      { icon: Map, text: 'Fully Customisable' },
      { icon: Tag, text: 'Custom Proposal' },
    ],
  },
];

const WHY_US = [
  {
    icon: NavIcon,
    title: 'Expert Local Guides',
    desc: 'Every guide is a mountain native with 10+ years on the trail.',
  },
  {
    icon: Shield,
    title: 'Certified Safety',
    desc: 'Strict evacuation protocols and certified safety equipment on all trips.',
  },
  {
    icon: Plane,
    title: 'End-to-End Logistics',
    desc: 'Permits, domestic transport, and curated accommodation — all handled.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Travel',
    desc: 'Leave-no-trace ethics supporting local Himalayan communities.',
  },
];

const REVIEWS = [
  {
    text: 'Samye Travels made our Annapurna Circuit trek absolutely seamless. Every permit, every lodge — handled flawlessly. Our guide Raj was outstanding.',
    author: 'Thomas & Claire M.',
    trip: 'Annapurna Circuit · 14 Days',
    initial: 'T',
    stars: 5,
  },
  {
    text: 'The Tibet overland tour was a once-in-a-lifetime experience. The logistics of getting all Tibet permits sorted without us lifting a finger was incredible.',
    author: 'Sarah K.',
    trip: 'Lhasa to Kathmandu Overland',
    initial: 'S',
    stars: 5,
  },
  {
    text: 'Paragliding over Pokhara was the highlight of my Nepal trip. The safety briefing was thorough and the instructor was a true professional. Highly recommend.',
    author: 'Marco R.',
    trip: 'Pokhara Adventure Sports',
    initial: 'M',
    stars: 5,
  },
  {
    text: "From the moment we landed to the day we left, Samye's team was reachable 24/7. That level of support on remote treks is genuinely rare.",
    author: 'Priya & Arjun D.',
    trip: 'Gokyo Lake Trek · 12 Days',
    initial: 'P',
    stars: 5,
  },
  {
    text: 'The India-Nepal combo circuit was spectacular. Two countries, one team managing everything. Communication was flawless throughout.',
    author: 'James L.',
    trip: 'Golden Triangle + Kathmandu',
    initial: 'J',
    stars: 5,
  },
];

export default function Home() {
  const navigate = useNavigate();

  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');
  const [matchResult, setMatchResult] = useState(null);

  const handleConciergeOpenChange = (open) => {
    setIsConciergeOpen(open);
    if (!open) {
      setUserPrompt('');
      setMatchResult(null);
    }
  };

  const handleConciergeMatch = (e) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;

    const p = userPrompt.toLowerCase();
    let match = {
      title: 'Bespoke Custom Journey',
      rationale:
        'Based on your preferences, building a custom itinerary from scratch is the best fit. Use our trip builder to combine tours and activities.',
      link: '/custom-tour',
      cta: 'Open Trip Builder',
    };
    if (
      p.includes('rafting') ||
      p.includes('extreme') ||
      p.includes('adrenaline') ||
      p.includes('paragliding') ||
      p.includes('bungee')
    ) {
      match = {
        title: 'Himalayan Adventure Sports',
        rationale:
          "You're looking for high-octane thrills — white-water rafting, paragliding, and climbing expeditions in our Adventure Sports collection fit best.",
        link: '/packages?category=adventures',
        cta: 'View Adventure Expeditions',
      };
    } else if (
      p.includes('relax') ||
      p.includes('culture') ||
      p.includes('temple') ||
      p.includes('monastery')
    ) {
      match = {
        title: 'Cultural Heritage Circuits',
        rationale:
          "You're leaning toward a cultural focus — explore our guided temple circuits, heritage tours, and sacred monastery stays.",
        link: '/packages?experienceTheme=Culture%20%26%20Lifestyle',
        cta: 'View Cultural Tours',
      };
    } else if (
      p.includes('everest') ||
      p.includes('annapurna') ||
      p.includes('trek') ||
      p.includes('hik')
    ) {
      match = {
        title: 'High-Altitude Treks',
        rationale:
          "You're looking for a classic Himalayan trail — we've filtered our catalog to walking and hiking expeditions.",
        link: '/packages?subTheme=Walking%20and%20Hiking%20Vacations',
        cta: 'View Trekking Packages',
      };
    }
    setMatchResult(match);
  };

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[85dvh] w-full items-center justify-center bg-navy bg-cover bg-center px-6 pt-24 pb-16 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl text-white">
            <span className="mb-4 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Himalayan Journeys Since 2010
            </span>
              <h1 className="font-serif text-5xl font-normal tracking-tight leading-tight text-white md:text-7xl text-balance">
                Samye Travels
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl text-pretty">
                Expertly crafted Himalayan expeditions, cultural tours, and bespoke adventure
                sports across Nepal, Tibet &amp; India.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/packages"
                  className="inline-flex items-center rounded-md bg-lapis px-7 py-3.5 text-sm font-semibold text-white no-underline shadow-sm transition-colors duration-150 hover:bg-lapis-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Explore Packages
                </Link>
                <Link
                  to="/custom-tour"
                  className="inline-flex items-center rounded-md border border-white/60 bg-navy/40 px-7 py-3.5 text-sm font-semibold text-white no-underline transition-colors duration-150 hover:border-white hover:bg-navy/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Design Your Itinerary
                </Link>
              </div>
            </div>
          </section>

          {/* Stats Strip */}
          <section className="bg-navy py-12" aria-label="Company highlights">
            <div className="mx-auto max-w-7xl px-4">
              <Swiper
                modules={[Pagination, A11y]}
                slidesPerView={2}
                spaceBetween={0}
                watchOverflow
                pagination={{ clickable: true }}
                breakpoints={{
                  600: { slidesPerView: 3 },
                  900: { slidesPerView: 4 },
                  1200: { slidesPerView: 6 },
                }}
                className="pb-10"
              >
                {STATS.map((s, i) => (
                  <SwiperSlide key={i}>
                    <div className="flex flex-col items-center justify-center border-r border-white/10 px-6 py-4 text-center last:border-r-0">
                        <span className="font-serif text-4xl font-normal text-gold tabular-nums">
                          {s.number}
                        </span>
                          <span className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-white/65">
                            {s.label}
                          </span>
                        </div>
                      </SwiperSlide>
            ))}
                    </Swiper>
                  </div>
      </section>

              {/* Journey Matcher Banner */}
              <section className="border-t border-white/10 bg-navy px-6 py-12 text-center text-white">
                <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
                  <Compass className="size-8 text-gold" aria-hidden="true" />
                    <h2 className="font-serif text-2xl font-normal text-white md:text-3xl text-balance">
                      Tell us your dream journey.
                    </h2>
                    <p className="max-w-lg text-base leading-relaxed text-white/75 text-pretty">
                      Skip the browsing. Describe your ideal pace, style, or destination — our Journey Matcher points you straight to the right packages.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsConciergeOpen(true)}
                      className="mt-2 inline-flex items-center gap-2 rounded-full bg-lapis px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-lapis-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                    >
                      <Sparkles className="size-4 shrink-0" aria-hidden="true" />
                      Match My Journey
                    </button>
                </div>
              </section>

              {/* Curated Package Collections */}
              <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <h2 className="font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
                      Our Curated Packages
                    </h2>
                    <p className="mt-3 text-base text-slate-ink text-pretty">
                      Choose from our specialized itineraries or craft a completely bespoke journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
                  {JOURNEYS.map((journey) => (
                    <Link
                      key={journey.title}
                      to={journey.to}
                      className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white no-underline shadow-sm transition-shadow duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-sand/40">
                        <img
                          src={journey.image}
                          alt={journey.title}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                          <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-lapis">
                            {journey.eyebrow}
                          </span>
                            <h3 className="mt-1.5 font-serif text-2xl font-normal text-navy text-balance">
                              {journey.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-ink text-pretty">
                              {journey.description}
                            </p>

                            <div className="mt-auto pt-5">
                                <div className="flex flex-wrap items-center gap-4 border-t border-sand/80 pt-3.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-muted-ink tabular-nums">
                                  {journey.meta.map((item) => {
                                    const MetaIcon = item.icon;
                                    return (
                                      <span key={item.text} className="inline-flex items-center gap-1.5">
                                        <MetaIcon className="size-3.5 text-lapis" aria-hidden="true" />
                                        {item.text}
                                      </span>
                                    );
                                  })}
                                </div>
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lapis transition-colors duration-150 group-hover:text-navy">
                                  {journey.cta}
                                  <ArrowRight className="size-4" aria-hidden="true" />
                                </span>
                              </div>
                            </div>
                          </Link>
          ))}
                      </div>
                    </section>

      {/* Why Us Strip */ }
                    < section className = "border-y border-sand bg-white px-6 py-14 md:px-10" >
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                      {WHY_US.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div key={item.title} className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivory text-lapis border border-sand">
                              <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="font-serif text-base font-normal text-navy text-balance">
                                  {item.title}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-slate-ink text-pretty">
                                  {item.desc}
                                </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
      </section>

              {/* Testimonials Carousel */}
              <section className="bg-ivory py-16">
                <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
                    <h2 className="font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
                      What Our Travellers Say
                    </h2>
                    <p className="mt-2.5 text-base text-slate-ink text-pretty">
                      Honest reflections from people who have journeyed with us.
                    </p>
                </div>

                <div className="mx-auto max-w-7xl px-2">
                  <Swiper
                    className="reviews-swiper"
                    modules={[Autoplay, Pagination, Navigation, A11y]}
                    slidesPerView={1}
                    spaceBetween={24}
                    loop
                    grabCursor
                    autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    pagination={{ clickable: true }}
                    navigation
                    breakpoints={{
                      680: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                    }}
                  >
                    {REVIEWS.map((r, i) => (
                      <SwiperSlide key={i} className="h-auto">
                        <article className="flex h-full flex-col gap-4 rounded-xl border border-sand bg-white p-7 shadow-sm">
                          <div className="flex items-center gap-1 text-gold" aria-label={`${r.stars} out of 5 stars`}>
                            {Array.from({ length: r.stars }).map((_, starIdx) => (
                              <Star key={starIdx} className="size-4 fill-gold text-gold" aria-hidden="true" />
                            ))}
                          </div>
                          <p className="flex-1 text-sm leading-relaxed text-slate-ink italic text-pretty">
                            &ldquo;{r.text}&rdquo;
                          </p>
                          <div className="flex items-center gap-3 border-t border-sand/70 pt-4">
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lapis font-serif text-base font-normal text-white">
                                {r.initial}
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold text-navy">{r.author}</div>
                                <div className="flex items-center gap-1.5 truncate text-xs text-muted-ink">
                                  <Mountain className="size-3.5 shrink-0 text-lapis" aria-hidden="true" />
                                  <span className="truncate">{r.trip}</span>
                                </div>
                              </div>
                            </div>
                        </article>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </section>

              {/* Journey Matcher Dialog */}
              <Dialog open={isConciergeOpen} onOpenChange={handleConciergeOpenChange}>
                <DialogContent className="max-w-xl p-0 overflow-hidden">
                  <div className="flex items-center gap-2.5 border-b border-sand bg-ivory px-6 py-4">
                    <Compass className="size-5 text-lapis" aria-hidden="true" />
                    <DialogTitle className="text-lg">Journey Matcher</DialogTitle>
                  </div>

                  <div className="p-6">
                    {!matchResult ? (
                      <form onSubmit={handleConciergeMatch} className="flex flex-col gap-4">
                        <div>
                            <h3 className="font-serif text-xl font-normal text-navy text-balance">
                              Describe your ideal trip
                            </h3>
                            <DialogDescription className="mt-1.5 leading-relaxed">
                              Mention whether you prefer trekking (Everest, Annapurna), cultural temples, or adventure sports like rafting and paragliding.
                            </DialogDescription>
                        </div>

                        <textarea
                          value={userPrompt}
                          onChange={(e) => setUserPrompt(e.target.value)}
                          placeholder="e.g., I have 10 days in November. Traveling with my partner, want culture + light trekking, nothing extreme..."
                          rows={5}
                          className="w-full resize-none rounded-lg border border-sand bg-white px-4 py-3 text-sm leading-relaxed text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                        />

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={!userPrompt.trim()}
                            className="inline-flex items-center gap-2 rounded-lg bg-lapis px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
                          >
                            Find My Match
                            <Send className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3.5">
                          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-lapis/10 text-lapis">
                            <Sparkles className="size-5" aria-hidden="true" />
                          </div>
                          <div>
                              <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                                Recommended Collection
                              </span>
                                <h3 className="mt-0.5 font-serif text-2xl font-normal text-navy text-balance">
                                  {matchResult.title}
                                </h3>
                              </div>
                          </div>

                          <div className="rounded-lg border border-sand bg-ivory p-4">
                            <p className="text-sm leading-relaxed text-slate-ink italic text-pretty">
                              &ldquo;{matchResult.rationale}&rdquo;
                            </p>
                          </div>

                          <div className="flex flex-col gap-3 sm:flex-row">
                            <button
                              type="button"
                              onClick={() => {
                                setMatchResult(null);
                                setUserPrompt('');
                              }}
                              className="flex-1 rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:bg-ivory hover:text-navy cursor-pointer"
                            >
                              Try Another Search
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                handleConciergeOpenChange(false);
                                navigate(matchResult.link);
                              }}
                              className="inline-flex flex-[2] items-center justify-center gap-2 rounded-lg bg-lapis px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
                            >
                              {matchResult.cta}
                              <ArrowRight className="size-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
            )}
                      </div>
        </DialogContent>
              </Dialog>
            </div>
            );
}
