import { Clock, MapPin, Phone, Star, Utensils } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export function InfoSection() {
  const { googleRating, pricePositioning, hours, phoneDisplay, phoneHref, address } =
    RESTAURANT_CONFIG;

  return (
    <section
      aria-labelledby="restaurant-info-heading"
      className="bg-[#263D2D] py-16 text-[#FAF5EB] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium tracking-wide text-[#D6A94E]">
              At a Glance
            </p>
            <h2
              id="restaurant-info-heading"
              className="mt-2 font-serif text-3xl font-semibold leading-[1.15] text-[#FAF5EB] sm:text-4xl"
            >
              Restaurant Information
            </h2>
          </div>
          <p className="text-sm text-[#F4EBD8]/80">
            {RESTAURANT_CONFIG.name} · Ravet, Pimpri-Chinchwad
          </p>
        </div>

        {/* Key Practical Details Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[#F4EBD8]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Opening Hours */}
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6A94E]">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Opening Hours</span>
            </div>
            <p className="mt-2.5 text-base font-semibold text-[#FAF5EB]">
              {hours.days}
            </p>
            <p className="mt-1 text-sm text-[#F4EBD8]/85 tabular-nums">
              {hours.time}
            </p>
          </div>

          {/* Phone */}
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6A94E]">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Phone</span>
            </div>
            <a
              href={phoneHref}
              className="mt-2.5 inline-block text-base font-semibold text-[#FAF5EB] tabular-nums underline decoration-[#D6A94E]/60 underline-offset-4 transition-colors hover:text-[#D6A94E]"
            >
              {phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-[#F4EBD8]/80">
              Dine-in &amp; takeaway enquiries
            </p>
          </div>

          {/* Typical Spend */}
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6A94E]">
              <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Typical Spend</span>
            </div>
            <p className="mt-2.5 text-base font-semibold text-[#FAF5EB] tabular-nums">
              {pricePositioning.range}
            </p>
            <p className="mt-1 text-sm text-[#F4EBD8]/80">
              {pricePositioning.note}
            </p>
          </div>

          {/* Rating (review count editable in restaurantConfig.ts) */}
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6A94E]">
              <Star className="h-4 w-4 shrink-0 fill-[#D6A94E]" aria-hidden="true" />
              <span>{googleRating.note}</span>
            </div>
            <p className="mt-2.5 font-serif text-2xl font-semibold text-[#FAF5EB] tabular-nums">
              {googleRating.score}
              <span className="ml-1 font-sans text-sm font-normal text-[#F4EBD8]/75">
                / 5
              </span>
            </p>
            <p className="mt-1 text-sm text-[#F4EBD8]/80">
              {googleRating.reviewCount
                ? `Based on ${googleRating.reviewCount} Google reviews`
                : 'Based on Google listing'}
            </p>
          </div>
        </div>

        {/* Address, Services & Amenities Row */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#F4EBD8]/15 pt-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6A94E]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Address</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#F4EBD8]/90">
              {address.full}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#D6A94E]">
              Services
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F4EBD8]/90">
              {RESTAURANT_CONFIG.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#D6A94E]">
              Amenities
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F4EBD8]/90">
              {RESTAURANT_CONFIG.amenities.map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
