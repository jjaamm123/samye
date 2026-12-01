import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';

/**
 * Accessible modal dialog powered by Base UI Dialog primitives.
 */
export function Dialog({ open, onOpenChange, children }) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </BaseDialog.Root>
  );
}

export function DialogContent({
  children,
  className,
  showCloseButton = true,
  closeLabel = 'Close modal',
  closeButtonClassName,
}) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-navy/75 animate-in fade-in-0 duration-150 ease-out" />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <BaseDialog.Popup
          className={cn(
            'relative w-full max-w-lg rounded-xl border border-sand bg-ivory text-ink shadow-xl outline-none animate-in fade-in-0 zoom-in-95 duration-150 ease-out',
            className
          )}
        >
          {showCloseButton && (
            <BaseDialog.Close
              aria-label={closeLabel}
              className={cn(
                'absolute top-3.5 right-3.5 z-10 inline-flex size-9 items-center justify-center rounded-lg border border-sand bg-cream text-slate-ink transition-colors duration-150 hover:bg-sand/50 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal cursor-pointer',
                closeButtonClassName
              )}
            >
              <X className="size-4" aria-hidden="true" />
            </BaseDialog.Close>
          )}
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogTitle({ className, ...props }) {
  return (
    <BaseDialog.Title
      className={cn('font-serif text-xl font-normal text-navy text-balance', className)}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }) {
  return (
    <BaseDialog.Description
      className={cn('text-sm text-slate-ink text-pretty', className)}
      {...props}
    />
  );
}

export function DialogClose(props) {
  return <BaseDialog.Close {...props} />;
}
