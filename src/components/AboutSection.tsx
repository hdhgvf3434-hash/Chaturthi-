import { Check } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Story & Highlights */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#A84D2B]">
              About Chaturthi Pure Veg
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.18] tracking-[-0.015em] text-[#263D2D] sm:text-4xl">
              {RESTAURANT_CONFIG.about.headline}
            </h2>

            <p className="mt-5 max-w-prose text-base leading-relaxed text-[#585547]">
              {RESTAURANT_CONFIG.about.description}
            </p>

            <ul className="mt-8 divide-y divide-[#263D2D]/12 border-t border-b border-[#263D2D]/12">
              {RESTAURANT_CONFIG.about.highlights.map((highlight) => (
                <li
                  key={highlight.title}
                  className="flex items-start gap-3.5 py-3.5"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A84D2B]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed sm:text-[15px]">
                    <span className="font-semibold text-[#292820]">
                      {highlight.title}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-[#585547]/60">
                      —
                    </span>
                    <span className="text-[#585547]">{highlight.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Editorial Maharashtrian Food Photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg bg-[#263D2D] sm:min-h-[380px]">
              <ResilientImage
                src={RESTAURANT_CONFIG.images.about}
                alt="Traditional Maharashtrian pure vegetarian dishes including aloo wadi, kothimbir wadi, yellow dal tadka, steamed rice, wheat rotis and solkadhi"
                fallbackTitle="Traditional Maharashtrian Dining"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#585547]">
              {RESTAURANT_CONFIG.disclaimers.photos}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
