import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Popover } from '@base-ui/react/popover';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { ChevronDown, Menu, Mountain, X } from 'lucide-react';
import { PillArrowButton } from './ui/SendPillButton';
import { EnquireEnvelopeIcon } from './ui/CtaIcons';
import { cn } from '../lib/cn';

const THEMES = [
  'Adventure & Active',
  'Nature & Discovery',
  'Culture & Lifestyle',
  'Leisure & Scenic',
];

const SUB_THEMES = [
  'Walking and Hiking Vacations',
  'Adventure Vacations',
  'Wildlife Vacations',
  'Leisure Vacations',
  'Cultural Vacations',
  'Foodie Vacations',
];

const TRAVEL_STYLES = ['Family', 'Group', 'Solo', 'Couples'];
const SEASONS = ['Spring', 'Summer', 'Fall', 'Winter'];
const LOCATIONS = ['Nepal', 'Tibet', 'India'];

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/custom-tour', label: 'Build My Trip' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = (path) => {
    const active = location.pathname === path;
    return cn(
      'relative py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm',
      active ? 'text-gold' : 'text-white/90 hover:text-gold'
    );
  };

  return (
    <header className="fixed top-0 left-0 z-40 w-full bg-transparent pt-[env(safe-area-inset-top)]">
      <div
        aria-hidden="true"
        className="navbar-top-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+0.25rem)]"
      />
      <div
        aria-hidden="true"
        className={cn(
          'navbar-scrolled-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+0.25rem)] transition-opacity duration-200',
          isScrolled ? 'opacity-100' : 'opacity-0'
        )}
      />
      <div className="flex h-16 w-full items-center justify-between gap-4 px-5 md:px-8 lg:px-10">
        {/* Standout Brand Logo flush left */}
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-sm no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold transition-colors duration-150 group-hover:bg-gold group-hover:text-navy">
            <Mountain className="size-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-2xl font-normal tracking-wide text-white whitespace-nowrap md:text-[1.7rem]">
            Samye <span className="text-gold">Travels</span>
          </span>
        </Link>

        {/* Desktop Navigation — evenly spaced across the center span */}
        <nav
          aria-label="Main navigation"
          className="hidden flex-1 items-center justify-evenly px-4 md:flex lg:px-12"
        >
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass('/about')}>
            About Us
          </Link>

          <div className="flex items-center gap-1">
            <Link to="/packages" className={navLinkClass('/packages')}>
              Packages
            </Link>
            <Popover.Root open={megaOpen} onOpenChange={setMegaOpen}>
              <Popover.Trigger
                aria-label="Browse packages menu"
                openOnHover
                delay={100}
                closeDelay={150}
                className="inline-flex size-7 items-center justify-center rounded-md text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
              >
                <ChevronDown
                  className={cn(
                    'size-4 transition-transform duration-150',
                    megaOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner sideOffset={14} align="center" className="z-40">
                  <Popover.Popup className="w-[min(92vw,52rem)] rounded-xl border border-sand bg-ivory p-6 text-ink shadow-xl outline-none animate-in fade-in-0 zoom-in-95 duration-150 ease-out">
                    <div className="grid grid-cols-4 gap-6">
                      <div>
                        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">Theme</p>
                        <div className="flex flex-col gap-2">
                          {THEMES.map((t) => (
                            <Link
                              key={t}
                              to={`/packages?experienceTheme=${encodeURIComponent(t)}`}
                              onClick={() => setMegaOpen(false)}
                              className="text-sm text-slate-ink no-underline transition-colors duration-150 hover:text-royal"
                            >
                              {t}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">Sub-Theme</p>
                        <div className="flex flex-col gap-2">
                          {SUB_THEMES.map((t) => (
                            <Link
                              key={t}
                              to={`/packages?subTheme=${encodeURIComponent(t)}`}
                              onClick={() => setMegaOpen(false)}
                              className="text-sm text-slate-ink no-underline transition-colors duration-150 hover:text-royal"
                            >
                              {t}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                            Style &amp; Season
                          </p>
                          <div className="flex flex-col gap-2">
                            {TRAVEL_STYLES.map((t) => (
                              <Link
                                key={t}
                                to={`/packages?travelStyle=${encodeURIComponent(t)}`}
                                onClick={() => setMegaOpen(false)}
                                className="text-sm text-slate-ink no-underline transition-colors duration-150 hover:text-royal"
                              >
                                {t}
                              </Link>
                            ))}
                            <div className="my-1 h-px bg-sand" />
                            {SEASONS.map((s) => (
                              <Link
                                key={s}
                                to={`/packages?season=${encodeURIComponent(s)}`}
                                onClick={() => setMegaOpen(false)}
                                className="text-sm text-slate-ink no-underline transition-colors duration-150 hover:text-royal"
                              >
                                {s}
                              </Link>
                            ))}
                          </div>
                      </div>

                      <div>
                          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                            Destinations
                          </p>
                          <div className="flex flex-col gap-2">
                            {LOCATIONS.map((t) => (
                              <Link
                                key={t}
                                to={`/packages?destination=${encodeURIComponent(t)}`}
                                onClick={() => setMegaOpen(false)}
                                className="text-sm text-slate-ink no-underline transition-colors duration-150 hover:text-royal"
                              >
                                {t}
                              </Link>
                            ))}
                            <div className="my-1 h-px bg-sand" />
                            <Link
                              to="/packages?category=adventures"
                              onClick={() => setMegaOpen(false)}
                              className="text-sm font-semibold text-royal no-underline hover:underline"
                            >
                              Adventure Sports →
                            </Link>
                          </div>
                      </div>
                    </div>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </div>

          <Link to="/custom-tour" className={navLinkClass('/custom-tour')}>
            Build My Trip
          </Link>
          <Link to="/gallery" className={navLinkClass('/gallery')}>
            Gallery
          </Link>
          <Link to="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>

        <div className="hidden shrink-0 md:block">
          <PillArrowButton
            to="/contact"
            label="Enquire Now"
            icon={EnquireEnvelopeIcon}
            size="sm"
          />
        </div>

        {/* Mobile Menu Dialog */}
        <BaseDialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <BaseDialog.Trigger
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-10 items-center justify-center rounded-md text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </BaseDialog.Trigger>

          <BaseDialog.Portal>
            <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-navy/75 animate-in fade-in-0 duration-150 ease-out md:hidden" />
            <BaseDialog.Viewport className="fixed inset-0 z-50 flex justify-end md:hidden">
              <BaseDialog.Popup className="flex h-dvh w-full max-w-xs flex-col bg-navy px-6 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-white shadow-xl outline-none animate-in fade-in-0 duration-150 ease-out">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <BaseDialog.Title className="font-serif text-lg font-normal text-white">
                      Samye Travels
                    </BaseDialog.Title>
                    <BaseDialog.Close
                      aria-label="Close navigation menu"
                      className="inline-flex size-9 items-center justify-center rounded-md text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </BaseDialog.Close>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-4">
                  {[
                    ...NAV_ITEMS.slice(0, 2),
                    { to: '/packages', label: 'Packages' },
                    ...NAV_ITEMS.slice(2),
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'rounded-md px-2 py-1.5 text-base font-medium no-underline transition-colors duration-150',
                        location.pathname === item.to
                          ? 'bg-white/10 text-gold'
                          : 'text-white/85 hover:text-gold'
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto pt-6">
                  <PillArrowButton
                    to="/contact"
                    label="Enquire Now"
                    icon={EnquireEnvelopeIcon}
                    size="md"
                    fullWidth
                    onClick={() => setMobileOpen(false)}
                  />
                </div>
              </BaseDialog.Popup>
            </BaseDialog.Viewport>
          </BaseDialog.Portal>
        </BaseDialog.Root>
      </div>
    </header>
  );
}
