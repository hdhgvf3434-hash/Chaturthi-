import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../config/restaurantConfig';

/**
 * Provides persistent WhatsApp access on desktop (floating bottom-right button)
 * and a compact fixed bottom action bar on mobile (Call · WhatsApp · Directions).
 *
 * Mobile bar height is 56px (`h-14`), so combined with the 56px top navbar
 * sticky chrome stays well within 15% of standard mobile viewport heights.
 */
export function WhatsAppWidgets() {
  const generalUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.general);
  const orderUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.order);

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={generalUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chaturthi Pure Veg on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#263D2D] px-5 py-3 text-sm font-semibold text-[#FAF5EB] shadow-lg ring-1 ring-[#D6A94E]/50 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1B2D20] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5 text-[#D6A94E]" strokeWidth={1.9} />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Fixed Bottom Action Bar (Call | WhatsApp | Directions) */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D6A94E]/35 bg-[#263D2D] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid h-14 grid-cols-3 divide-x divide-[#F4EBD8]/15">
          <a
            href={RESTAURANT_CONFIG.phoneHref}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#FAF5EB] transition-colors active:bg-[#1B2D20]"
          >
            <Phone className="h-4 w-4 text-[#D6A94E]" strokeWidth={1.9} />
            <span>Call</span>
          </a>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 bg-[#A84D2B] text-[11px] font-semibold text-white transition-colors active:bg-[#8C3D20]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            <span>WhatsApp</span>
          </a>

          <a
            href={RESTAURANT_CONFIG.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#FAF5EB] transition-colors active:bg-[#1B2D20]"
          >
            <MapPin className="h-4 w-4 text-[#D6A94E]" strokeWidth={1.9} />
            <span>Directions</span>
          </a>
        </div>
      </nav>
    </>
  );
}
