import PriceDisplay from './PriceDisplay';
import { getPriceDisplayType } from '../utils/priceHelpers';
import { PillArrowButton } from './ui/SendPillButton';
import { EnquireEnvelopeIcon } from './ui/CtaIcons';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';

const TRUST_BADGES = [
  { icon: '★', value: '4.9 / 5', label: 'Guest Rating' },
  { icon: '✦', value: '500+', label: 'Travellers' },
  { icon: '✓', value: 'TAAN', label: 'Certified' },
];

function ExpertSidebar({ item, itemType = 'tour', onEnquireClick, formatPrice }) {
  const isPriceObject = item?.price && typeof item.price === 'object';
  const isPOR = isPriceObject && getPriceDisplayType(item.price) === 'por';

  const waMessage = encodeURIComponent(
    `Hi Samye Travels! I'd like to speak to an expert about the "${item?.title || 'tour'}" and discuss pricing and dates.`
  );

  return (
    <aside className="sticky top-24 flex flex-col gap-5">
      <div className="card-hover-fx rounded-xl border border-gold/25 bg-onyx p-6 text-gold">
        <div className="mb-5 flex items-center gap-3.5">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-royal text-gold"
            aria-hidden="true"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em]">Your travel specialist</p>
            <p className="text-sm font-semibold">Samye Travels Team</p>
          </div>
        </div>

        <div className="mb-5 border-y border-gold/20 py-4">
          {isPOR ? (
            <div>
              <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em]">Pricing</span>
              <div className="font-serif text-lg font-normal italic">Price on Request</div>
            </div>
          ) : isPriceObject ? (
            <div>
              <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em]">
                {getPriceDisplayType(item.price) === 'exact' ? 'Price' : 'From'}
              </span>
              <div className="flex items-baseline gap-1 font-serif text-2xl font-normal tabular-nums">
                <PriceDisplay price={item.price} size="lg" className="font-normal" />
                <span className="font-sans text-sm font-normal">/ person</span>
              </div>
            </div>
          ) : (
            <div>
              <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em]">From</span>
              <div className="flex items-baseline gap-1 font-serif text-2xl font-normal tabular-nums">
                {formatPrice ? formatPrice(item?.price) : `$${item?.price ?? '—'}`}
                <span className="font-sans text-sm font-normal">/ person</span>
              </div>
            </div>
          )}
        </div>

        <p className="mb-5 text-sm leading-relaxed text-pretty">
          Speak to an expert to personalise this {itemType} — dates, group size, extensions, and budget are all flexible.
        </p>

        <PillArrowButton
          id="ed-enquire-btn"
          onClick={onEnquireClick}
          label="Enquire Now"
          icon={EnquireEnvelopeIcon}
          size="md"
          fullWidth
          className="mb-2.5"
        />

        {WHATSAPP_NUMBER && (
          <a
            id="ed-whatsapp-btn"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-950/30 px-5 py-3 text-sm font-semibold text-gold no-underline transition-colors duration-150 hover:bg-emerald-600 hover:text-white"
          >
            Chat on WhatsApp
          </a>
        )}
      </div>

      <div className="card-hover-fx grid grid-cols-3 overflow-hidden rounded-xl border border-gold/25 bg-onyx text-gold">
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge.label}
            className="flex flex-col items-center gap-0.5 border-r border-gold/20 px-2 py-4 text-center last:border-r-0"
          >
            <span className="text-base" aria-hidden="true">{badge.icon}</span>
            <span className="font-serif text-sm font-normal tabular-nums">{badge.value}</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em]">{badge.label}</span>
          </div>
        ))}
      </div>
    </aside>
        );
}

        export default ExpertSidebar;
