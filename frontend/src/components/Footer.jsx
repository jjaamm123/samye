import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  return (
    <footer className="mt-auto bg-navy pt-14 text-white/75">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-b border-white/10 px-6 pb-12 md:grid-cols-4 md:px-10">
        {/* Brand Column */}
        <div className="md:col-span-2">
            <span className="mb-3 block font-serif text-2xl font-normal text-white">
              Samye Travels
            </span>
            <p className="max-w-sm text-sm leading-relaxed text-white/70 text-pretty">
              Crafting extraordinary journeys across Nepal, Tibet, and India since 2010.
              Your adventure, tailored to your pace and purpose.
            </p>
        </div>

        {/* Navigation Links */}
        <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Explore
            </h4>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <Link to="/" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                Home
              </Link>
              <Link to="/packages" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                Packages
              </Link>
              <Link to="/custom-tour" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                Build My Trip
              </Link>
              <Link to="/gallery" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                Gallery
              </Link>
              <Link to="/about" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                About Us
              </Link>
              <Link to="/contact" className="text-sm text-white/75 no-underline transition-colors duration-150 hover:text-gold">
                Contact
              </Link>
            </nav>
        </div>

        {/* Contact Info */}
        <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Get in Touch
            </h4>
            <div className="space-y-2 text-sm text-white/75">
              <p>namaste@samyetravels.com</p>
              <p className="tabular-nums">+977 1-4412345</p>
              <p>Thamel Marg, Kathmandu 44600, Nepal</p>
              <p className="pt-2">
                {whatsappNumber ? (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gold no-underline transition-colors duration-150 hover:text-white"
                  >
                    WhatsApp Us →
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="font-semibold text-gold no-underline transition-colors duration-150 hover:text-white"
                  >
                    Plan Your Trip →
                  </Link>
                )}
              </p>
            </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 py-5 text-center text-xs text-white/60 tabular-nums">
        © {currentYear} Samye Travels. All rights reserved. · Crafted in Nepal
      </div>
    </footer>
  );
}
