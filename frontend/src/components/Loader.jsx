import { cn } from '../lib/cn';

const Loader = ({ message = 'Loading journeys...', className = '' }) => {
  return (
    <div
      className={cn(
        'flex min-h-[240px] w-full flex-col items-center justify-center py-16',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div className="mb-4 size-10 rounded-full border-2 border-sand border-t-royal animate-spin" />
      <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-slate-ink">{message}</p>
    </div>
  );
};

export default Loader;
