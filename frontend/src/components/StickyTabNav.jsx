import { useEffect, useState } from 'react';
import { cn } from '../lib/cn';

function StickyTabNav({ tabs }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id || '');

  useEffect(() => {
    const sectionEls = tabs
      .map((t) => document.getElementById(t.id))
      .filter(Boolean);

    if (!sectionEls.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-80px 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tabs]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: offset, behavior: 'smooth' });
    setActiveId(id);
  };

  return (
    <nav
      className="sticky top-16 z-30 border-b border-sand bg-white"
      aria-label="Page sections"
    >
      <div className="mx-auto flex max-w-7xl overflow-x-auto px-4 md:px-8">
        {tabs.map((tab) => {
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              id={`tab-${tab.id}`}
              onClick={() => scrollToSection(tab.id)}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'relative shrink-0 border-b-2 px-5 py-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis cursor-pointer',
                isActive
                  ? 'border-lapis text-navy'
                  : 'border-transparent text-muted-ink hover:text-navy'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default StickyTabNav;
