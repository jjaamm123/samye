import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Check, Landmark, Mountain, Sparkles, Wind } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from './ui/Dialog';
import { cn } from '../lib/cn';

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';

const GOALS = [
  { id: 'Trekking', label: 'Trekking', icon: Mountain, desc: 'High-altitude trails & summits' },
  { id: 'Culture', label: 'Culture', icon: Landmark, desc: 'Monasteries, temples & heritage' },
  { id: 'Luxury', label: 'Luxury', icon: Sparkles, desc: 'Curated lodges & comfort' },
  { id: 'Thrill', label: 'Thrill', icon: Wind, desc: 'Rafting, paragliding & adventure' },
];

function StepDots({ current, total }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            'h-2 rounded-full transition-colors duration-150',
            i < current ? 'w-5 bg-lapis' : 'w-2 bg-sand'
          )}
        />
      ))}
    </div>
  );
}

function SuccessState({ tripName, onClose }) {
  const waText = encodeURIComponent(
    `Hi Samye Travels! I just submitted my custom expedition enquiry (${tripName || 'my bespoke trip'}). I'd love to chat with your experts.`
  );

  return (
    <div className="py-4 text-center">
      <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-50 text-emerald-600">
        <Check className="size-8" aria-hidden="true" />
      </div>

      <DialogTitle className="text-2xl">Blueprint Received</DialogTitle>
      <DialogDescription className="mx-auto mt-2.5 max-w-sm leading-relaxed">
        Your bespoke blueprint is in the hands of our experts. Expect a personalised proposal within 24 hours.
      </DialogDescription>

      <div className="mt-6 flex flex-col items-center gap-3">
        {WA_NUMBER ? (
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors duration-150 hover:bg-emerald-700"
          >
            Chat with our experts on WhatsApp
          </a>
        ) : (
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg bg-lapis px-6 py-3 text-sm font-semibold text-white no-underline transition-colors duration-150 hover:bg-lapis-hover"
          >
            Visit Contact Page
          </Link>
        )}

        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium text-muted-ink underline underline-offset-2 hover:text-navy cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function MultiStepLeadModal({ isOpen, onClose, selectedTours, tripName }) {
  const TOTAL_STEPS = 3;

  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    tripGoal: '',
    travelDates: '',
    groupSize: 2,
    name: '',
    email: '',
    whatsapp: '',
  });

  const handleOpenChange = (open) => {
    if (!open) {
      onClose();
      setCurrentStep(1);
      setIsSuccess(false);
      setErrorMsg('');
      setFormData({
        tripGoal: '',
        travelDates: '',
        groupSize: 2,
        name: '',
        email: '',
        whatsapp: '',
      });
    }
  };

  const setField = (key, val) => setFormData((f) => ({ ...f, [key]: val }));

  const canAdvance = (() => {
    if (currentStep === 1) return Boolean(formData.tripGoal);
    if (currentStep === 2)
      return Boolean(formData.travelDates.trim()) && Number(formData.groupSize) >= 1;
    if (currentStep === 3)
      return Boolean(formData.name.trim()) && Boolean(formData.email.trim());
    return false;
  })();

  const handleSubmit = async () => {
    if (!canAdvance || isSubmitting) return;
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const selectedTourIds = (selectedTours ?? [])
        .map((t) => t._id)
        .filter(Boolean);
      const payload = {
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        tripGoal: formData.tripGoal,
        travelDates: formData.travelDates,
        groupSize: Number(formData.groupSize),
        selectedTourIds,
        tourId: selectedTourIds[0] ?? null,
        tourTitle: (selectedTours ?? []).map((t) => t.title).join(', '),
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/api/leads`, payload);
      setIsSuccess(true);
    } catch (err) {
      console.error('Lead submission error:', err);
      setErrorMsg(
        err?.response?.data?.message ||
        'Something went wrong. Please try again or contact us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden p-0">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-sand bg-ivory px-6 py-4 pr-14">
          <StepDots
            current={isSuccess ? TOTAL_STEPS + 1 : currentStep}
            total={TOTAL_STEPS}
          />
          {!isSuccess && (
            <span className="text-xs font-medium text-muted-ink tabular-nums">
              Step {currentStep} of {TOTAL_STEPS}
            </span>
          )}
        </div>

        <div className="max-h-[75dvh] overflow-y-auto p-6">
          {isSuccess ? (
            <SuccessState tripName={tripName} onClose={() => handleOpenChange(false)} />
          ) : (
            <>
              {currentStep === 1 && (
                <div>
                  <DialogTitle className="text-2xl">
                    What&apos;s the spirit of your journey?
                  </DialogTitle>
                  <DialogDescription className="mt-1.5 leading-relaxed">
                    Choose the experience that resonates most so we can tailor your proposal.
                  </DialogDescription>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {GOALS.map((g) => {
                      const active = formData.tripGoal === g.id;
                      const Icon = g.icon;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          id={`goal-${g.id.toLowerCase()}`}
                          onClick={() => setField('tripGoal', g.id)}
                          className={cn(
                            'relative flex flex-col items-start rounded-lg border p-4 text-left transition-colors duration-150 cursor-pointer',
                            active
                              ? 'border-navy bg-navy text-white'
                              : 'border-sand bg-white text-navy hover:border-lapis'
                          )}
                        >
                          <Icon
                            className={cn(
                              'mb-2.5 size-5',
                              active ? 'text-gold' : 'text-lapis'
                            )}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-bold">{g.label}</span>
                          <span
                            className={cn(
                              'mt-1 text-xs leading-snug',
                              active ? 'text-white/75' : 'text-muted-ink'
                            )}
                          >
                            {g.desc}
                          </span>
                          {active && (
                            <span className="absolute top-3 right-3 flex size-5 items-center justify-center rounded-full bg-gold text-navy">
                              <Check className="size-3" aria-hidden="true" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <DialogTitle className="text-2xl">Logistics</DialogTitle>
                  <DialogDescription className="mt-1.5 leading-relaxed">
                    Share your timeline and group size so we can plan the right pacing.
                  </DialogDescription>

                  <div className="mt-5 space-y-5">
                    <div>
                      <label
                        htmlFor="logistics-dates"
                        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                      >
                        Preferred Travel Dates *
                      </label>
                      <input
                        id="logistics-dates"
                        type="text"
                        placeholder="e.g. October 2026, or Oct 10 – Oct 24"
                        value={formData.travelDates}
                        onChange={(e) => setField('travelDates', e.target.value)}
                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="logistics-size-val"
                        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                      >
                        Group Size *
                      </label>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center overflow-hidden rounded-lg border border-sand bg-white">
                          <button
                            type="button"
                            id="logistics-size-dec"
                            aria-label="Decrease group size"
                            onClick={() =>
                              setField('groupSize', Math.max(1, Number(formData.groupSize) - 1))
                            }
                            className="inline-flex size-10 items-center justify-center bg-ivory text-base font-bold text-navy hover:bg-sand/50 cursor-pointer"
                          >
                            −
                          </button>
                          <input
                            id="logistics-size-val"
                            type="number"
                            min="1"
                            max="50"
                            value={formData.groupSize}
                            onChange={(e) =>
                              setField('groupSize', Math.max(1, Number(e.target.value)))
                            }
                            className="w-16 border-x border-sand py-2 text-center text-sm font-bold text-navy tabular-nums focus-visible:outline-none"
                          />
                          <button
                            type="button"
                            id="logistics-size-inc"
                            aria-label="Increase group size"
                            onClick={() => setField('groupSize', Number(formData.groupSize) + 1)}
                            className="inline-flex size-10 items-center justify-center bg-ivory text-base font-bold text-navy hover:bg-sand/50 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        {Number(formData.groupSize) >= 4 && (
                          <span className="text-xs font-semibold text-emerald-700">
                            Group discount applies!
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <DialogTitle className="text-2xl">Almost there</DialogTitle>
                  <DialogDescription className="mt-1.5 leading-relaxed">
                    Leave your details and our expedition team will reach out within 24 hours.
                  </DialogDescription>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="e.g. Alexandra Chen"
                        value={formData.name}
                        onChange={(e) => setField('name', e.target.value)}
                        autoComplete="name"
                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setField('email', e.target.value)}
                        autoComplete="email"
                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink"
                      >
                        WhatsApp Number{' '}
                          <span className="font-normal tracking-normal normal-case text-muted-ink">
                            (optional)
                          </span>
                      </label>
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        placeholder="+977 98XXXXXXXX"
                        value={formData.whatsapp}
                        onChange={(e) => setField('whatsapp', e.target.value)}
                        autoComplete="tel"
                        className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                      />
                    </div>

                    {(selectedTours?.length ?? 0) > 0 && (
                      <div className="rounded-lg border border-sand bg-ivory p-3.5 text-xs leading-relaxed text-slate-ink">
                        <strong className="mb-1 block text-navy tabular-nums">
                          Your selection ({selectedTours.length} packages):
                        </strong>
                        {selectedTours.map((t) => (
                          <span key={t.uid || t._id} className="block truncate">
                            • {t.title}
                          </span>
                        ))}
                      </div>
                    )}

                    {errorMsg && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-crimson">
                        {errorMsg}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div
                className={cn(
                  'mt-7 flex items-center gap-3',
                  currentStep === 1 ? 'justify-end' : 'justify-between'
                )}
              >
                {currentStep > 1 && (
                  <button
                    type="button"
                    id="modal-back-btn"
                    onClick={() => {
                      setCurrentStep((s) => s - 1);
                      setErrorMsg('');
                    }}
                    className="rounded-lg border border-sand bg-white px-5 py-2.5 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:bg-ivory hover:text-navy cursor-pointer"
                  >
                    ← Back
                  </button>
                )}

                {currentStep === TOTAL_STEPS ? (
                  <button
                    type="button"
                    id="modal-submit-btn"
                    onClick={handleSubmit}
                    disabled={!canAdvance || isSubmitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-lapis px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Enquiry →'}
                  </button>
                ) : (
                  <button
                    type="button"
                    id="modal-next-btn"
                    onClick={() => {
                      if (canAdvance) setCurrentStep((s) => s + 1);
                    }}
                    disabled={!canAdvance}
                    className="rounded-lg bg-lapis px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-lapis-hover disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
                  >
                    Next →
                  </button>
                )}
              </div>

              <p className="mt-4 text-center text-xs text-muted-ink">
                Your details are private and will never be shared.
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default MultiStepLeadModal;
