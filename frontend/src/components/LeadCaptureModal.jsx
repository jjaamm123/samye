import { useState } from 'react';
import axios from 'axios';
import { Check, Download, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from './ui/Dialog';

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
      <DialogContent className="max-w-md overflow-hidden p-0">
        {status === 'success' ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-50 text-emerald-600">
              <Check className="size-8" aria-hidden="true" />
            </div>
            <DialogTitle className="text-2xl">You&apos;re all set!</DialogTitle>
            <DialogDescription className="mt-2.5 leading-relaxed">
              Your details have been received. Click below to view and download the full itinerary for{' '}
              <strong className="font-semibold text-navy">{item.title}</strong>.
            </DialogDescription>

            <button
              type="button"
              onClick={handleDownload}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-lapis px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover cursor-pointer"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Itinerary PDF
            </button>
            <p className="mt-4 text-xs text-muted-ink">
              Our team will also reach out within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="bg-navy px-6 py-6 pr-14 text-white">
              <div className="mb-3 flex size-10 items-center justify-center rounded-lg border border-gold/40 bg-gold/10 text-gold">
                <FileText className="size-5" aria-hidden="true" />
              </div>
              <DialogTitle className="text-xl text-white">
                Unlock the Full Itinerary
              </DialogTitle>
              <DialogDescription className="mt-1.5 text-white/75">
                Enter your details to view the day-by-day itinerary and pricing breakdown for{' '}
                <strong className="font-semibold text-gold">{item.title}</strong>.
              </DialogDescription>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
              <div>
                <label
                  htmlFor="lcm-name"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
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
                  className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                />
              </div>

              <div>
                <label
                  htmlFor="lcm-email"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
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
                  className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                />
              </div>

              <div>
                <label
                  htmlFor="lcm-whatsapp"
                  className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                >
                  WhatsApp Number{' '}
                  <span className="font-normal tracking-normal normal-case text-muted-ink">(optional)</span>
                </label>
                <input
                  id="lcm-whatsapp"
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="+977 98XXXXXXXX"
                  autoComplete="tel"
                  className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                />
              </div>

              {status === 'error' && errorMsg && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-crimson">
                  {errorMsg}
                </div>
              )}

              <button
                id="lcm-submit-btn"
                type="submit"
                disabled={status === 'loading'}
                className="w-full rounded-lg bg-lapis py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover disabled:opacity-60 cursor-pointer"
              >
                {status === 'loading' ? 'Sending...' : 'Get My Free Itinerary'}
              </button>

              <p className="text-center text-xs text-muted-ink">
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
