import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../config/restaurantConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer when Escape is pressed
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const orderUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.order);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#263D2D]/98 border-b border-[#D6A94E]/25 backdrop-blur-sm'
          : 'bg-[#263D2D] border-b border-[#F4EBD8]/10'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="font-serif text-base font-semibold tracking-[0.06em] text-[#F4EBD8] whitespace-nowrap shrink-0 transition-colors hover:text-[#D6A94E] sm:text-lg"
        >
          {RESTAURANT_CONFIG.shortName}
        </a>

        {/* Zone 2: Clean Typography Nav Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#F4EBD8]/90 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#D6A94E] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) + Hamburger (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-md bg-[#A84D2B] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8C3D20] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#F4EBD8] transition-colors hover:bg-[#35523D] md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#F4EBD8]/15 bg-[#1B2D20] md:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#F4EBD8]/10 text-base font-medium text-[#F4EBD8] transition-colors hover:text-[#D6A94E] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#A84D2B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8C3D20]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Order on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
