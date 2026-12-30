import { ArrowDownRight, ExternalLink, MapPin, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from '../config/restaurantConfig';
import { PureVegIcon } from './PureVegIcon';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const orderUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.order);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-[#1B2D20] lg:min-h-[660px]"
    >
      {/* Full-bleed Hero Photography */}
      <ResilientImage
        src={RESTAURANT_CONFIG.images.hero}
        alt="Authentic Maharashtrian and North Indian pure vegetarian feast with paneer handi, kala masala curry, butter garlic naan, kothimbir wadi and solkadhi"
        fallbackTitle={RESTAURANT_CONFIG.name}
        priority
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Measured dark forest contrast scrim for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17261B]/95 via-[#1B2D20]/80 to-[#1B2D20]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#17261B]/85 via-transparent to-[#17261B]/35 md:from-[#17261B]/60 md:to-transparent"
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-4xl animate-fade-rise">
          {/* Subtle gold rule kicker */}
          <div className="mb-5 flex items-center gap-3 text-sm font-medium tracking-wide text-[#D6A94E]">
            <PureVegIcon className="h-3.5 w-3.5" />
            <span>Ravet, Pimpri-Chinchwad</span>
          </div>

          <h1
            className="max-w-2xl font-serif font-semibold leading-[1.08] tracking-[-0.02em] text-[#FAF5EB]"
            style={{ fontSize: 'clamp(2.35rem, 5vw, 4rem)' }}
          >
            {RESTAURANT_CONFIG.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F4EBD8]/90 sm:text-lg">
            {RESTAURANT_CONFIG.hero.supportingText}
          </p>

          {/* Hero CTA buttons with Order on Zomato alongside WhatsApp and Directions */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
            <a
              href="#menu"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F4EBD8] px-6 py-2.5 text-sm font-semibold text-[#263D2D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
            >
              <span>Explore Our Menu</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={2} />
            </a>

            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#A84D2B] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8C3D20]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href={RESTAURANT_CONFIG.zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on Zomato (opens in a new tab)"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#CB202D] px-6 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#AD1B26]"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>Order on Zomato</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" strokeWidth={1.8} aria-hidden="true" />
            </a>

            <a
              href={RESTAURANT_CONFIG.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#F4EBD8]/45 bg-[#1B2D20]/45 px-5 py-2.5 text-sm font-medium text-[#FAF5EB] whitespace-nowrap shrink-0 backdrop-blur-[2px] transition-colors duration-150 hover:border-[#D6A94E] hover:bg-[#1B2D20]/75"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#D6A94E]" strokeWidth={1.8} />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Unboxed inline information strip */}
          <div className="mt-10 flex max-w-2xl flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#D6A94E]/30 pt-5 text-sm font-medium text-[#F4EBD8]/90">
            {RESTAURANT_CONFIG.hero.infoStrip.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#D6A94E]">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
