import { useState } from 'react';
import axios from 'axios';
import { Check, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from './ui/Dialog';
import { ItineraryListIcon, PaperPlaneIcon } from './ui/CtaIcons';

const FIELD_CLASS =
  'w-full rounded-lg border border-gold/30 bg-navy px-3.5 py-2.5 text-sm text-gold placeholder:text-gold/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold';

function LeadCaptureModal({ tour, adventure, itemType = 'tour', onClose }) {
  const item = tour || adventure;
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please enter your name and email address.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setErrorMsg('');
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/leads`, {
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        tourId: item?._id,
        tourTitle: item?.title,
      });
      setStatus('success');
    } catch (err) {
      console.error('Lead capture error:', err);
      setErrorMsg('Something went wrong. Please try again or contact us directly.');
      setStatus('error');
    }
  };

  const handleDownload = () => {
    const routeSegment = itemType === 'adventure' ? 'adventure' : 'tour';
    if (item?._id) {
      window.open(`/${routeSegment}/${item._id}?print=1`, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  if (!item) return null;

  return (
    <Dialog
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="max-w-md overflow-hidden border border-gold/25 bg-onyx p-0 text-gold"
        closeButtonClassName="border-gold/30 bg-onyx text-gold hover:bg-royal hover:text-gold"
      >
        {status === 'success' ? (
          <div className="p-8 text-center text-gold">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full border-2 border-emerald-500/60 bg-emerald-950/50 text-emerald-400">
              <Check className="size-8" aria-hidden="true" />
            </div>
            <DialogTitle className="text-2xl text-gold">You&apos;re all set!</DialogTitle>
            <DialogDescription className="mt-2.5 leading-relaxed text-gold">
              Your details have been received. Click below to view and download the full itinerary for{' '}
              <strong className="font-semibold text-gold">{item.title}</strong>.
            </DialogDescription>

            <button
              type="button"
              onClick={handleDownload}
              className="cta-brand mt-6 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold cursor-pointer"
            >
              <ItineraryListIcon className="size-5 shrink-0" />
              Download Itinerary PDF
            </button>
            <p className="mt-4 text-xs text-gold">
              Our team will also reach out within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="border-b border-gold/20 bg-navy px-6 py-6 pr-14 text-gold">
              <div className="mb-3 flex size-10 items-center justify-center rounded-lg border border-gold/40 bg-royal text-gold">
                <FileText className="size-5" aria-hidden="true" />
              </div>
              <DialogTitle className="text-xl text-gold">
                Unlock the Full Itinerary
              </DialogTitle>
              <DialogDescription className="mt-1.5 text-gold">
                Enter your details to view the day-by-day itinerary and pricing breakdown for{' '}
                <strong className="font-semibold text-gold">{item.title}</strong>.
              </DialogDescription>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6 text-gold" noValidate>
              <div>
                <label
                  htmlFor="lcm-name"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold"
                >
                  Full Name *
                </label>
                <input
                  id="lcm-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alexandra Chen"
                  required
                  autoComplete="name"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="lcm-email"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold"
                >
                  Email Address *
                </label>
                <input
                  id="lcm-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="lcm-whatsapp"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold"
                >
                  WhatsApp Number{' '}
                  <span className="font-normal tracking-normal normal-case text-gold/75">(optional)</span>
                </label>
                <input
                  id="lcm-whatsapp"
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="+977 98XXXXXXXX"
                  autoComplete="tel"
                  className={FIELD_CLASS}
                />
              </div>

              {status === 'error' && errorMsg && (
                <div className="rounded-lg border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-gold">
                  {errorMsg}
                </div>
              )}

              <button
                id="lcm-submit-btn"
                type="submit"
                disabled={status === 'loading'}
                className="cta-brand inline-flex w-full items-center justify-center gap-2 rounded-md py-3 text-sm font-semibold cursor-pointer"
              >
                <PaperPlaneIcon className="size-5 shrink-0" />
                {status === 'loading' ? 'Sending...' : 'Get My Free Itinerary'}
              </button>

              <p className="text-center text-xs text-gold">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default LeadCaptureModal;
