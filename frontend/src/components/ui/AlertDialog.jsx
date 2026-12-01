import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import { cn } from '../../lib/cn';

/**
 * Accessible confirmation dialog for destructive or irreversible actions.
 */
export function AlertDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  destructive = true,
  loading = false,
}) {
  return (
    <BaseAlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-navy/75 animate-in fade-in-0 duration-150 ease-out" />
        <BaseAlertDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <BaseAlertDialog.Popup className="w-full max-w-md rounded-xl border border-sand bg-ivory p-6 text-ink shadow-xl outline-none animate-in fade-in-0 zoom-in-95 duration-150 ease-out">
              <BaseAlertDialog.Title className="font-serif text-xl font-normal text-navy text-balance">
                {title}
              </BaseAlertDialog.Title>
              {description && (
                <BaseAlertDialog.Description className="mt-2 text-sm leading-relaxed text-slate-ink text-pretty">
                  {description}
                </BaseAlertDialog.Description>
              )}
              <div className="mt-6 flex items-center justify-end gap-3">
                <BaseAlertDialog.Close
                  type="button"
                  disabled={loading}
                  className="rounded-lg border border-sand bg-cream px-4 py-2 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-sand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal disabled:opacity-50 cursor-pointer"
                >
                  {cancelLabel}
                </BaseAlertDialog.Close>
                <button
                  type="button"
                  disabled={loading}
                  onClick={onConfirm}
                  className={cn(
                    'rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 cursor-pointer',
                    destructive
                      ? 'bg-crimson hover:bg-red-700 focus-visible:ring-crimson'
                      : 'bg-royal hover:bg-royal-hover focus-visible:ring-royal'
                  )}
                >
                  {loading ? 'Working...' : confirmLabel}
                </button>
              </div>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Viewport>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
