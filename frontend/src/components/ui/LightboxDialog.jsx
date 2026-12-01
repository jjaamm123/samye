import { useEffect } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

/**
 * Keyboard-accessible image lightbox powered by Base UI Dialog.
 * Supports string URLs or objects with { mediaUrl, title, location }.
 */
export function LightboxDialog({ items = [], activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);
  const current = isOpen ? items[activeIndex] : null;
  const src = typeof current === 'string' ? current : current?.mediaUrl;
  const title = typeof current === 'string' ? '' : current?.title;
  const location = typeof current === 'string' ? '' : current?.location;

  useEffect(() => {
    if (!isOpen || items.length <= 1) return undefined;
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onChangeIndex]);

  return (
    <BaseDialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-navy/90 animate-in fade-in-0 duration-150 ease-out" />
        <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <BaseDialog.Popup className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col items-center justify-center outline-none animate-in fade-in-0 zoom-in-95 duration-150 ease-out">
            <BaseDialog.Title className="sr-only">
              {title || `Gallery image ${(activeIndex ?? 0) + 1}`}
            </BaseDialog.Title>

            <BaseDialog.Close
              aria-label="Close lightbox"
              className="fixed top-[calc(1rem+env(safe-area-inset-top))] right-[calc(1rem+env(safe-area-inset-right))] z-50 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-navy/90 text-white transition-colors duration-150 hover:border-crimson hover:bg-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <X className="size-5" aria-hidden="true" />
            </BaseDialog.Close>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  className="fixed top-1/2 left-[calc(1rem+env(safe-area-inset-left))] z-50 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/90 text-white transition-colors duration-150 hover:border-royal hover:bg-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  className="fixed top-1/2 right-[calc(1rem+env(safe-area-inset-right))] z-50 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/90 text-white transition-colors duration-150 hover:border-royal hover:bg-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}

            <div className="overflow-hidden rounded-xl border border-white/15 bg-navy shadow-2xl">
              {src && (
                <img
                  src={src}
                  alt={title || `Gallery image ${(activeIndex ?? 0) + 1}`}
                  className="block max-h-[74dvh] max-w-[90vw] object-contain"
                />
              )}
            </div>

            {(title || location || items.length > 1) && (
              <div className="mt-4 flex flex-col items-center gap-1 text-center text-white">
                {title && (
                  <p className="font-serif text-lg font-normal text-balance">{title}</p>
                )}
                {location && (
                  <p className="inline-flex items-center gap-1.5 text-sm text-white/75">
                    <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                    <span>{location}</span>
                  </p>
                )}
                {items.length > 1 && (
                  <span className="mt-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85 tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
              </div>
            )}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
