import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../config/restaurantConfig';

export function LocationSection() {
  const generalUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.general);

  return (
    <section
      id="location"
      className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#A84D2B]">
            Location &amp; Contact
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#263D2D] sm:text-4xl">
            Visit Us in Ravet
          </h2>
          <p className="mt-3 text-base text-[#585547]">
            Conveniently located near Shell Petrol Pump in Ravet, Pimpri-Chinchwad,
            with free parking available for diners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Details Panel */}
          <div className="flex flex-col justify-between rounded-lg border border-[#263D2D]/12 bg-[#F4EBD8]/60 p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#263D2D]">
                  <MapPin className="h-4 w-4 text-[#A84D2B]" aria-hidden="true" />
                  <span>Full Address</span>
                </div>
                <address className="mt-2 not-italic text-[15px] leading-relaxed text-[#292820]">
                  {RESTAURANT_CONFIG.address.line1},<br />
                  {RESTAURANT_CONFIG.address.line2}.
                </address>
              </div>

              <div className="border-t border-[#263D2D]/12 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#263D2D]">
                  <Clock className="h-4 w-4 text-[#A84D2B]" aria-hidden="true" />
                  <span>Opening Hours</span>
                </div>
                <p className="mt-2 text-[15px] text-[#292820]">
                  {RESTAURANT_CONFIG.hours.days}
                </p>
                <p className="text-[15px] font-medium text-[#263D2D] tabular-nums">
                  {RESTAURANT_CONFIG.hours.time}
                </p>
              </div>

              <div className="border-t border-[#263D2D]/12 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#263D2D]">
                  <Phone className="h-4 w-4 text-[#A84D2B]" aria-hidden="true" />
                  <span>Phone &amp; WhatsApp</span>
                </div>
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="mt-2 inline-block text-lg font-semibold text-[#263D2D] tabular-nums hover:text-[#A84D2B]"
                >
                  {RESTAURANT_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={RESTAURANT_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#263D2D] px-5 py-2.5 text-sm font-semibold text-[#FAF5EB] transition-colors duration-150 hover:bg-[#1B2D20]"
              >
                <Navigation className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                <span>Get Directions</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#263D2D]/25 bg-white px-4 py-2 text-sm font-semibold text-[#263D2D] whitespace-nowrap transition-colors duration-150 hover:border-[#263D2D] hover:bg-[#F4EBD8]"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span>Call Now</span>
                </a>

                <a
                  href={generalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#A84D2B] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#8C3D20]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Map for Ravet Branch */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-lg border border-[#263D2D]/15 bg-[#E8DCC4]">
              <iframe
                title="Google Map showing Hotel Chaturthi Pure Veg, near Shell Petrol Pump, Ravet, Pimpri-Chinchwad"
                src={RESTAURANT_CONFIG.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[340px] w-full border-0 lg:min-h-full"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#585547]">
              Showing the Ravet branch near Shell Petrol Pump, Pimpri-Chinchwad (412101).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
