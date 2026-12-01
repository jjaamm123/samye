import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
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
} from 'lucide-react';
import Navbar from '../components/Navbar';
import HeroVideoBackground from '../components/HeroVideoBackground';
import { AnimatedTestimonials } from '../components/ui/AnimatedTestimonials';
import { PillArrowButton } from '../components/ui/SendPillButton';
import {
  CompassIcon,
  FoldedMapIcon,
  MountainPeakIcon,
} from '../components/ui/CtaIcons';
import { cn } from '../lib/cn';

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
    ctaIcon: CompassIcon,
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
    ctaIcon: MountainPeakIcon,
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
    ctaIcon: FoldedMapIcon,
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
    id: 1,
    content:
      'Samye Travels made our Annapurna Circuit trek absolutely seamless. Every permit, every lodge — handled flawlessly. Our guide Raj was outstanding.',
    name: 'Thomas & Claire M.',
    role: 'Annapurna Circuit · 14 Days',
    company: 'Nepal',
    initial: 'T',
    rating: 5,
  },
  {
    id: 2,
    content:
      'The Tibet overland tour was a once-in-a-lifetime experience. The logistics of getting all Tibet permits sorted without us lifting a finger was incredible.',
    name: 'Sarah K.',
    role: 'Lhasa to Kathmandu Overland',
    company: 'Tibet',
    initial: 'S',
    rating: 5,
  },
  {
    id: 3,
    content:
      'Paragliding over Pokhara was the highlight of my Nepal trip. The safety briefing was thorough and the instructor was a true professional. Highly recommend.',
    name: 'Marco R.',
    role: 'Pokhara Adventure Sports',
    company: 'Nepal',
    initial: 'M',
    rating: 5,
  },
  {
    id: 4,
    content:
      "From the moment we landed to the day we left, Samye's team was reachable 24/7. That level of support on remote treks is genuinely rare.",
    name: 'Priya & Arjun D.',
    role: 'Gokyo Lake Trek · 12 Days',
    company: 'Nepal',
    initial: 'P',
    rating: 5,
  },
  {
    id: 5,
    content:
      'The India-Nepal combo circuit was spectacular. Two countries, one team managing everything. Communication was flawless throughout.',
    name: 'James L.',
    role: 'Golden Triangle + Kathmandu',
    company: 'India & Nepal',
    initial: 'J',
    rating: 5,
  },
];

const OPERATING_REGIONS = [
  'Kathmandu Valley',
  'Everest Region',
  'Annapurna Sanctuary',
  'Tibet & Lhasa',
  'Ladakh & India',
];

export default function Home() {
  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-navy px-6 pt-24 pb-16 text-center"
      >
        <HeroVideoBackground />
        <div className="absolute inset-0 z-[1] bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl text-white">
          <span className="mb-6 inline-block rounded border border-gold/55 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold md:text-sm">
            Himalayan Journeys Since 2010
          </span>
          <h1 className="font-serif text-6xl font-normal tracking-tight leading-[1.04] text-white sm:text-7xl md:text-8xl lg:text-[6.5rem] text-balance">
            Samye Travels
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl md:text-2xl text-pretty">
            Expertly crafted Himalayan expeditions, cultural tours, and bespoke adventure
            sports across Nepal, Tibet &amp; India.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <PillArrowButton
              to="/packages"
              label="Explore Packages"
              icon={CompassIcon}
              size="lg"
            />
            <PillArrowButton
              to="/custom-tour"
              label="Design Your Itinerary"
              icon={FoldedMapIcon}
              size="lg"
            />
          </div>
        </div>
      </section>

          {/* Stats Strip */}
          <section className="stats-gradient-bar py-12" aria-label="Company highlights">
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

      {/* Curated Package Collections */}
      <section className="mx-auto w-full max-w-[1840px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
            Our Curated Packages
          </h2>
          <p className="mt-3 text-base text-slate-ink text-pretty">
            Choose from our specialized itineraries or craft a completely bespoke journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {JOURNEYS.map((journey, index) => {
            const CtaIcon = journey.ctaIcon;
            return (
              <Link
                key={journey.title}
                to={journey.to}
                className={cn(
                  'group card-hover-fx relative flex flex-col overflow-hidden rounded-xl border-0 bg-royal text-gold no-underline hover:bg-gold hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[340px] sm:flex-row lg:min-h-[380px] xl:min-h-[410px]',
                  index === 2 && 'lg:col-span-2 lg:mx-auto lg:w-[calc(50%-0.875rem)]'
                )}
              >
                <div className="relative z-0 h-56 w-full shrink-0 overflow-hidden sm:absolute sm:inset-y-0 sm:left-0 sm:h-auto sm:w-[68%] lg:w-[70%]">
                  <img
                    src={journey.image}
                    alt={journey.title}
                    loading="lazy"
                    className="size-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="curated-card-scrim pointer-events-none absolute inset-0 z-[1]"
                />
                <div
                  aria-hidden="true"
                  className="curated-card-scrim-hover pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
                />

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6 text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal group-focus-visible:text-royal sm:ml-auto sm:w-[44%] sm:flex-none sm:items-end sm:p-7 sm:text-right sm:[text-shadow:0_1px_2px_rgba(0,18,46,0.45)] group-hover:[text-shadow:none] lg:w-[42%] lg:p-8 xl:w-[40%] xl:p-9">
                  <div className="w-full">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] sm:text-xs xl:text-[13px]">
                      {journey.eyebrow}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-normal leading-tight text-balance lg:text-[1.75rem] xl:text-[2rem]">
                      {journey.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-pretty lg:text-[15px]">
                      {journey.description}
                    </p>
                  </div>

                  <div className="mt-6 flex w-full flex-col items-start border-t border-gold/30 pt-4 transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-royal/25 sm:items-end">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums sm:justify-end lg:text-xs">
                      {journey.meta.map((item) => {
                        const MetaIcon = item.icon;
                        return (
                          <span key={item.text} className="inline-flex items-center gap-1.5">
                            <MetaIcon className="size-3.5 shrink-0 lg:size-4" aria-hidden="true" />
                            {item.text}
                          </span>
                        );
                      })}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 lg:text-[15px]">
                      <span>{journey.cta}</span>
                      <CtaIcon className="size-5 shrink-0 lg:size-[1.35rem]" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why Us Strip */}
      <section className="border-y border-gold/25 bg-royal px-6 py-14 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-royal-hover/50 text-gold">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-normal text-gold text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gold text-pretty">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

              {/* Traveller Reviews */}
              <AnimatedTestimonials
                badgeText="4.9 / 5 Traveller Rating"
                title="What Our Travellers Say"
                subtitle="Honest reflections from trekkers, cultural explorers, and families who have journeyed across Nepal, Tibet, and India with us."
                testimonials={REVIEWS}
                trustedCompaniesTitle="Guided Expeditions & Cultural Circuits Across"
                trustedCompanies={OPERATING_REGIONS}
              />
            </div>
            );
}
