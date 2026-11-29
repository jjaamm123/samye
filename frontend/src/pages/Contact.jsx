import { useState } from 'react';
import axios from 'axios';
import { ArrowRight, Check, X } from 'lucide-react';
import Navbar from '../components/Navbar';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December', 'Flexible',
];

function Contact() {
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    travelMonth: 'Flexible',
    groupSize: '2',
    budgetRange: 'Standard',
  });

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    axios
      .post(`${import.meta.env.VITE_API_URL}/api/inquiries`, formData)
      .then(() => {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          travelMonth: 'Flexible',
          groupSize: '2',
          budgetRange: 'Standard',
        });
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .catch((err) => {
        console.error(err);
        setSubmitStatus('error');
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      <section
        className="relative flex min-h-[44dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl text-white">
            <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              We&apos;d Love to Hear From You
            </span>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
                Get in Touch
              </h1>
            </div>
          </section>

          <main className="mx-auto max-w-7xl px-6 py-14 md:px-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Headquarters Panel */}
              <aside className="rounded-xl bg-navy p-8 text-white/80 lg:sticky lg:top-24 lg:col-span-4">
                  <h2 className="font-serif text-2xl font-normal text-white text-balance">
                    Samye Travels
                  </h2>
                    <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                      Headquarters
                    </p>

                    <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
                      <div>
                          <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                            Address
                          </span>
                          <p className="text-sm leading-relaxed text-white/80">
                            Thamel Marg
                            <br />
                            Kathmandu 44600
                            <br />
                            Nepal
                          </p>
                      </div>

                      <div className="border-t border-white/10 pt-5">
                          <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                            Email
                          </span>
                          <p className="text-sm text-white/80">namaste@samyetravels.com</p>
                      </div>

                      <div>
                          <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                            Phone
                          </span>
                          <p className="text-sm text-white/80 tabular-nums">+977 1-4412345</p>
                      </div>

                      <div className="border-t border-white/10 pt-5">
                          <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                            Office Hours
                          </span>
                          <p className="text-sm leading-relaxed text-white/80 tabular-nums">
                            Sunday – Friday
                            <br />
                            9:00 AM – 6:00 PM NST
                          </p>
                      </div>
                    </div>
                  </aside>

                  {/* Inquiry Form Card */}
                  <div className="rounded-xl border border-sand bg-white p-6 shadow-sm sm:p-10 lg:col-span-8">
                      <h2 className="mb-6 border-b border-sand pb-4 font-serif text-2xl font-normal text-navy text-balance">
                        Start Planning Your Journey
                      </h2>

                      <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                              <label htmlFor="contact-name" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                Your Name
                              </label>
                              <input
                                id="contact-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                                className="w-full rounded-lg border border-sand bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                              />
                          </div>
                          <div>
                              <label htmlFor="contact-email" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                Your Email
                              </label>
                              <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                                className="w-full rounded-lg border border-sand bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                              />
                          </div>
                        </div>

                        <div>
                            <label htmlFor="contact-subject" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                              Subject
                            </label>
                            <input
                              id="contact-subject"
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              placeholder="Subject — e.g. Enquiry about Nepal Trek"
                              required
                              className="w-full rounded-lg border border-sand bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                              <label htmlFor="contact-month" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                Travel Month
                              </label>
                              <select
                                id="contact-month"
                                name="travelMonth"
                                value={formData.travelMonth}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                              >
                                {MONTHS.map((m) => (
                                  <option key={m} value={m}>
                                    {m}
                                  </option>
                                ))}
                              </select>
                          </div>

                          <div>
                              <label htmlFor="contact-group" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                Group Size
                              </label>
                              <select
                                id="contact-group"
                                name="groupSize"
                                value={formData.groupSize}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                              >
                                <option value="1">Solo (1)</option>
                                <option value="2">Couple (2)</option>
                                <option value="3-5">Small Group (3-5)</option>
                                <option value="6+">Large Group (6+)</option>
                              </select>
                          </div>

                          <div>
                              <label htmlFor="contact-budget" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                                Budget Range
                              </label>
                              <select
                                id="contact-budget"
                                name="budgetRange"
                                value={formData.budgetRange}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                              >
                                <option value="Standard">Standard</option>
                                <option value="Premium">Premium</option>
                                <option value="Luxury">Luxury</option>
                              </select>
                          </div>
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-slate-ink">
                              Message
                            </label>
                            <textarea
                              id="contact-message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="Tell us about your dream journey — destinations, specific treks, anything you have in mind..."
                              rows={5}
                              required
                              className="w-full resize-y rounded-lg border border-sand bg-white px-4 py-2.5 text-sm leading-relaxed text-navy placeholder:text-muted-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis"
                            />
                        </div>

                        {submitStatus === 'success' && (
                          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
                            <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                            Message sent! We will get back to you within 24 hours.
                          </div>
                        )}
                        {submitStatus === 'error' && (
                          <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
                            <X className="size-4 shrink-0 text-crimson" aria-hidden="true" />
                            Something went wrong. Please try again or email us directly.
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-lapis px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-lapis-hover disabled:opacity-60 cursor-pointer"
                        >
                          {submitting ? 'Sending...' : 'Send Message'}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </button>
                      </form>
                  </div>
                </div>
              </main>
            </div>
            );
}

            export default Contact;
