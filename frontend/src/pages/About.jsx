import { MapPin, Heart, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';

const VALUES = [
  {
    icon: MapPin,
    title: 'Deep Local Knowledge',
    desc: 'Every guide is a local expert — born in the mountains, trained on the trails, fluent in both language and landscape.',
  },
  {
    icon: Heart,
    title: 'Spiritual Sensitivity',
    desc: 'We approach sacred spaces with respect and humility, ensuring travellers experience authentic cultural and religious heritage.',
  },
  {
    icon: Globe,
    title: 'Responsible Travel',
    desc: 'We minimise environmental impact, support local communities, and ensure that our journeys leave the mountains better than we found them.',
  },
];

function About() {
  return (
    <div className="min-h-dvh w-full bg-cream">
      <Navbar />

      <section
        className="relative flex min-h-[44dvh] w-full flex-col items-center justify-center bg-navy bg-cover bg-center px-6 pt-28 pb-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1585016495481-91613a3ab1bc?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl text-white">
            <span className="mb-3 inline-block rounded border border-gold/50 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Who We Are
            </span>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white md:text-5xl text-balance">
                Our Story
              </h1>
            </div>
          </section>

          <main className="mx-auto max-w-7xl px-6 py-16 md:px-10">
            <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="mb-4 block h-0.5 w-12 bg-royal" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
                    Himalayan Journeys Since 2010
                  </h2>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-ink">
                    <p className="text-pretty">
                      Founded in the heart of the Himalayas, Samye Travels was born from a deep reverence
                      for the majestic peaks and rich spiritual heritage of Nepal, Tibet, and India.
                    </p>
                    <p className="text-pretty">
                      We believe that travel is not just about seeing new places, but about profound personal
                      transformation. Our expert guides are locals who know the hidden trails, the sacred
                      monasteries, and the authentic heartbeat of the mountains.
                    </p>
                    <p className="text-pretty">
                      Every journey we craft is tailored to honour the landscape, the culture, and — most
                      importantly — the traveller. Whether you seek the solitude of a high-altitude trek
                      or the warmth of a monastery stay, we will get you there safely and meaningfully.
                    </p>
                  </div>
              </div>

              <div className="card-hover-fx overflow-hidden rounded-xl border border-sand bg-ivory p-2">
                <img
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80"
                  alt="Himalayan landscape"
                  className="h-80 w-full rounded-lg object-cover sm:h-96"
                />
              </div>
            </section>

            <section className="mt-20">
              <div className="mx-auto mb-12 max-w-2xl text-center">
                  <h2 className="font-serif text-3xl font-normal text-navy md:text-4xl text-balance">
                    What We Stand For
                  </h2>
                  <p className="mt-2.5 text-base text-slate-ink text-pretty">
                    The principles that guide every journey we create.
                  </p>
              </div>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
                {VALUES.map((val) => {
                  const Icon = val.icon;
                  return (
                    <article
                      key={val.title}
                      className="card-hover-fx rounded-xl border-0 bg-royal p-8 text-center text-gold"
                    >
                      <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-lg border border-gold/40 bg-royal-hover/50 text-gold">
                        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-xl font-normal text-gold text-balance">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-gold text-pretty">
                        {val.desc}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          </main>
        </div>
        );
}

        export default About;
