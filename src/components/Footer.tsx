import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B2D20] text-[#F4EBD8]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold tracking-[0.06em] text-[#FAF5EB]">
              {RESTAURANT_CONFIG.shortName}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F4EBD8]/80">
              {RESTAURANT_CONFIG.footerTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-wide text-[#D6A94E]">
              Quick Links
            </p>
            <nav aria-label="Footer Navigation" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#F4EBD8]/85 transition-colors hover:text-[#D6A94E]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#D6A94E]">
              Contact
            </p>
            <div className="mt-3 space-y-1.5 text-sm text-[#F4EBD8]/85">
              <p>
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="font-medium text-[#FAF5EB] tabular-nums transition-colors hover:text-[#D6A94E]"
                >
                  {RESTAURANT_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>{RESTAURANT_CONFIG.address.short}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#F4EBD8]/12 pt-6 text-xs text-[#F4EBD8]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {RESTAURANT_CONFIG.name}. All rights reserved.
          </p>
          <p>{RESTAURANT_CONFIG.disclaimers.photos}</p>
        </div>
      </div>
    </footer>
  );
}
