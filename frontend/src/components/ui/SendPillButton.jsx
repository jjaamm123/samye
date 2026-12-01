import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn';
import { CompassIcon, PaperPlaneIcon } from './CtaIcons';

const SIZE_CLASSES = {
  sm: {
    button: 'h-9 px-4 text-xs gap-2',
    icon: 'size-[18px]',
  },
  md: {
    button: 'h-11 px-6 text-sm gap-2.5',
    icon: 'size-5',
  },
  lg: {
    button: 'h-12 px-7 text-base gap-3',
    icon: 'size-[22px]',
  },
};

/**
 * Minimally rounded rectangular CTA button/link using the #00204C->#003F98 / #D8A60F gradient fade scheme.
 */
export function PillArrowButton({
  id,
  label,
  loadingLabel = 'Sending...',
  loading = false,
  fullWidth = false,
  size = 'md',
  icon = CompassIcon,
  to,
  type = 'button',
  onClick,
  className,
}) {
  const Icon = icon;
  const dims = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const sharedClass = cn(
    'cta-brand group inline-flex items-center justify-center rounded-md font-semibold no-underline shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2',
    dims.button,
    fullWidth && 'w-full',
    loading ? 'cursor-not-allowed opacity-65' : 'cursor-pointer active:scale-[0.99]',
    className
  );

  const innerContent = (
    <>
      <span className="whitespace-nowrap">
        {loading ? loadingLabel : label}
      </span>
      {loading ? (
        <Loader2 className={cn(dims.icon, 'shrink-0 animate-spin')} aria-hidden="true" />
      ) : (
        <Icon
          className={cn(
            dims.icon,
            'shrink-0 transition-transform duration-300 ease-out group-hover:scale-105'
          )}
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link id={id} to={to} onClick={onClick} className={sharedClass}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={loading}
      onClick={onClick}
      className={sharedClass}
    >
      {innerContent}
    </button>
  );
}

/**
 * Form submit button wrapper defaulting to type="submit" with a paper-plane icon.
 */
export function SendPillButton({ icon = PaperPlaneIcon, ...props }) {
  return <PillArrowButton type="submit" size="md" icon={icon} {...props} />;
}
