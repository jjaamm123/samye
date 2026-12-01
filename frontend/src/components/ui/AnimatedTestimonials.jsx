import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Mountain, Quote, Star } from 'lucide-react';
import { motion as Motion, useInView, useReducedMotion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from './Avatar';
import { Separator } from './Separator';
import { cn } from '../../lib/cn';

/**
 * Split-layout animated testimonials showcase adapted for Samye Travels'
 * Cream, Ivory, Navy, Royal Blue, and Gold visual language.
 */
export function AnimatedTestimonials({
  title = 'What Our Travellers Say',
  subtitle = 'Honest reflections from trekkers, cultural explorers, and families who have journeyed across Nepal, Tibet, and India with us.',
  badgeText = 'Verified Himalayan Journeys',
  testimonials = [],
  autoRotateInterval = 6000,
  trustedCompanies = [],
  trustedCompaniesTitle = 'Guided Expeditions & Cultural Circuits Across',
  className,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  const total = testimonials.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    if (autoRotateInterval <= 0 || total <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, autoRotateInterval);

    return () => clearInterval(interval);
  }, [autoRotateInterval, isPaused, total]);

  if (total === 0) {
    return null;
  }

  const handlePrev = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.45,
        ease: 'easeOut',
      },
    },
  };

  const shouldShow = isInView || Boolean(prefersReducedMotion);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-label={title}
      className={cn('overflow-hidden bg-cream py-20 md:py-24', className)}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Motion.div
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          animate={shouldShow ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left side: Editorial heading, badge, and controls */}
          <Motion.div variants={itemVariants} className="flex flex-col justify-center lg:col-span-5">
            <div className="space-y-5">
              {badgeText && (
                <div className="inline-flex items-center gap-2 rounded-full border border-royal bg-royal px-3.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold shadow-xs">
                  <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" />
                  <span>{badgeText}</span>
                </div>
              )}

              <h2 className="font-serif text-3xl font-normal tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
                {title}
              </h2>

              <p className="max-w-lg text-base leading-relaxed text-slate-ink md:text-lg text-pretty">
                {subtitle}
              </p>

              {total > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                  <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose a traveller review">
                    {testimonials.map((t, index) => {
                      const isActive = safeActiveIndex === index;
                      return (
                        <button
                          key={t.id ?? index}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View testimonial ${index + 1} from ${t.name}`}
                          onClick={() => setActiveIndex(index)}
                          className={cn(
                            'h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:ring-offset-cream cursor-pointer',
                            isActive
                              ? 'w-10 bg-royal'
                              : 'w-2.5 bg-sand hover:bg-royal/45'
                          )}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous review"
                      className="inline-flex size-9 items-center justify-center rounded-full border border-sand bg-ivory text-royal shadow-xs transition-colors duration-150 hover:border-royal hover:bg-royal hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal cursor-pointer"
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next review"
                      className="inline-flex size-9 items-center justify-center rounded-full border border-sand bg-ivory text-royal shadow-xs transition-colors duration-150 hover:border-royal hover:bg-royal hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal cursor-pointer"
                    >
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Motion.div>

          {/* Right side: Animated stacked review cards */}
          <Motion.div
            variants={itemVariants}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="relative w-full min-h-[320px] sm:min-h-[300px] md:min-h-[315px] lg:col-span-7"
          >
            {/* Subtle Samye brand backdrop accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-4 size-24 rounded-2xl border border-royal/15 bg-royal/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-4 size-24 rounded-2xl border border-gold/30 bg-gold/15"
            />

            {testimonials.map((testimonial, index) => {
              const isActive = safeActiveIndex === index;
              const starCount = Math.max(1, Math.min(5, testimonial.rating || 5));
              const fallbackInitial =
                testimonial.initial || testimonial.name?.charAt(0) || 'S';

              return (
                <Motion.div
                  key={testimonial.id ?? index}
                  aria-hidden={!isActive}
                  className="absolute inset-0"
                  initial={
                    prefersReducedMotion
                      ? { opacity: isActive ? 1 : 0, x: 0, scale: 1 }
                      : { opacity: 0, x: 64, scale: 0.94 }
                  }
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: prefersReducedMotion ? 0 : isActive ? 0 : 64,
                    scale: prefersReducedMotion ? 1 : isActive ? 1 : 0.94,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.45,
                    ease: 'easeInOut',
                  }}
                  style={{
                    zIndex: isActive ? 10 : 0,
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                >
                  <article className="group card-hover-fx flex h-full flex-col justify-between rounded-2xl border-0 bg-royal p-6 text-gold hover:bg-gold hover:text-royal sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex gap-1.5"
                        aria-label={`${starCount} out of 5 stars`}
                      >
                        {Array.from({ length: starCount }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="size-4 fill-gold text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:fill-royal group-hover:text-royal sm:size-5"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="font-sans text-xs font-medium tracking-[0.15em] text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal tabular-nums">
                        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-1 items-center py-4">
                      <div className="flex items-start gap-3.5 sm:gap-4">
                        <Quote
                          className="mt-1 size-7 shrink-0 rotate-180 text-gold/35 transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal/30 sm:size-8"
                          aria-hidden="true"
                        />
                        <blockquote className="text-base leading-relaxed text-gold italic transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal sm:text-[1.075rem] sm:leading-[1.7] text-pretty">
                          {testimonial.content}
                        </blockquote>
                      </div>
                    </div>

                    <div>
                      <Separator className="mb-4 bg-gold/25 transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-royal/25" />

                      <div className="flex items-center gap-3.5">
                        <Avatar className="size-12 border border-gold/50 shadow-xs transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-royal">
                          {testimonial.avatar && (
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          )}
                          <AvatarFallback className="bg-royal-hover/65 text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-royal group-hover:text-gold">
                            {fallbackInitial}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <h3 className="truncate font-serif text-base font-normal text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal sm:text-lg">
                            {testimonial.name}
                          </h3>
                          <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal sm:text-sm">
                            <Mountain className="size-3.5 shrink-0 text-gold transition-colors duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal" aria-hidden="true" />
                            <span className="truncate">
                              {testimonial.role}
                              {testimonial.company ? ` · ${testimonial.company}` : ''}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Motion.div>
              );
            })}
          </Motion.div>
        </Motion.div>

        {/* Operating Regions / Destinations Strip */}
        {trustedCompanies.length > 0 && (
          <Motion.div
            variants={itemVariants}
            initial={prefersReducedMotion ? 'visible' : 'hidden'}
            animate={shouldShow ? 'visible' : 'hidden'}
            className="mt-16 border-t border-sand pt-12 text-center md:mt-20"
          >
            <h3 className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
              {trustedCompaniesTitle}
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {trustedCompanies.map((place) => (
                <span
                  key={place}
                  className="font-serif text-lg tracking-wide text-navy/55 md:text-xl"
                >
                  {place}
                </span>
              ))}
            </div>
          </Motion.div>
        )}
      </div>
    </section>
  );
}

export default AnimatedTestimonials;
