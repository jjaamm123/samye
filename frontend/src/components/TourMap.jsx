import { useState } from 'react';

const ROYAL = '#00204C';
const GOLD = '#D8A60F';
const NAVY = '#232526';
const BEIGE = '#F7EDE2';

function generateStops(count) {
  if (count === 0) return [];
  if (count === 1) return [{ x: 350, y: 100 }];

  const WIDTH = 700;
  const HEIGHT = 200;
  const PAD = 60;

  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const x = PAD + t * (WIDTH - PAD * 2);
    const y = HEIGHT / 2 + Math.sin(t * Math.PI * 1.4) * (HEIGHT * 0.28);
    return { x, y };
  });
}

function buildPath(stops) {
  if (stops.length < 2) return '';
  const pts = stops.map((s) => `${s.x},${s.y}`).join(' L ');
  return `M ${pts}`;
}

function TourMap({ itinerary = [] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!itinerary?.length) {
    return (
      <div className="rounded-lg border border-dashed border-sand p-10 text-center text-sm italic text-muted-ink">
        Route map will appear once itinerary days are added.
      </div>
    );
  }

  const stops = generateStops(itinerary.length);
  const pathD = buildPath(stops);

  return (
    <div className="relative rounded-lg border border-sand bg-cream">
      <svg
        viewBox="0 0 700 200"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        className="block w-full"
        aria-label="Tour route map"
        role="img"
      >
        <defs>
          <pattern id="tm-grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <line x1="50" y1="0" x2="50" y2="50" stroke="#e0d9cc" strokeWidth="0.5" />
            <line x1="0" y1="50" x2="50" y2="50" stroke="#e0d9cc" strokeWidth="0.5" />
          </pattern>
        </defs>

        <rect width="700" height="200" fill={BEIGE} />
        <rect width="700" height="200" fill="url(#tm-grid)" />

        {stops.length > 1 && (
          <path
            d={pathD}
            fill="none"
            stroke={ROYAL}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 4"
          />
        )}

        {stops.map((stop, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <g
              key={idx}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(isHovered ? null : idx)}
              tabIndex={0}
              role="button"
              aria-label={`Stop ${idx + 1}: ${itinerary[idx]?.title || ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setHoveredIdx(isHovered ? null : idx);
                }
              }}
            >
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isHovered ? 14 : 12}
                fill={isHovered ? ROYAL : '#FCF2E4'}
                stroke={ROYAL}
                strokeWidth="2"
              />
              <text
                x={stop.x}
                y={stop.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fontWeight="700"
                fill={isHovered ? '#ffffff' : ROYAL}
                className="pointer-events-none select-none"
              >
                {idx + 1}
              </text>
              <text
                x={stop.x}
                y={stop.y + 24}
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="600"
                fill={NAVY}
                className="pointer-events-none select-none"
              >
                {(itinerary[idx]?.title || '').slice(0, 16)}
                {(itinerary[idx]?.title?.length || 0) > 16 ? '…' : ''}
              </text>
            </g>
          );
        })}

        {stops.length > 0 && (() => {
          const last = stops[stops.length - 1];
          return (
            <g className="pointer-events-none">
              <line x1={last.x} y1={last.y - 14} x2={last.x} y2={last.y - 36} stroke={GOLD} strokeWidth="1.5" />
              <rect x={last.x} y={last.y - 46} width="28" height="10" rx="1" fill={GOLD} />
              <text
                x={last.x + 14}
                y={last.y - 40}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="6"
                fontWeight="700"
                fill={NAVY}
                className="select-none"
              >
                END
              </text>
            </g>
          );
        })()}
      </svg>

      {hoveredIdx !== null && itinerary[hoveredIdx] && (
        <div
          className="absolute bottom-[calc(100%+8px)] z-30 w-60 -translate-x-1/2 rounded-lg border border-gold/30 bg-navy p-4 text-white shadow-lg"
          style={{ left: `${(stops[hoveredIdx]?.x / 700) * 100}%` }}
        >
          <span className="mb-1 block font-sans text-xs font-bold uppercase tracking-[0.15em] text-gold tabular-nums">
            Day {itinerary[hoveredIdx].day}
          </span>
          <strong className="mb-1.5 block text-sm font-semibold text-white">
            {itinerary[hoveredIdx].title}
          </strong>
          {itinerary[hoveredIdx].description && (
            <p className="mb-2.5 text-xs leading-relaxed text-white/70 line-clamp-3">
              {itinerary[hoveredIdx].description}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('section-itinerary');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              setHoveredIdx(null);
            }}
            className="text-xs font-semibold text-gold underline underline-offset-2 hover:text-white cursor-pointer"
          >
            View in Itinerary →
          </button>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-sand px-4 py-2.5 text-xs text-muted-ink">
        <span className="flex items-center gap-2">
          <span className="inline-block size-2.5 rounded-full border-2 border-royal bg-ivory" />
          Route stop — click or hover to preview
        </span>
        <span className="tabular-nums">
          {itinerary.length} stops · {itinerary[itinerary.length - 1]?.day || itinerary.length} days
        </span>
      </div>
    </div>
  );
}

export default TourMap;
