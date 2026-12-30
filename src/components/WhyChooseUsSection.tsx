import { Flame, Leaf, ShoppingBag, Users } from 'lucide-react';

const REASONS = [
  {
    icon: Leaf,
    title: '100% Pure Vegetarian',
    description:
      'Every dish across Maharashtrian, North Indian and Indo-Chinese kitchens is strictly pure vegetarian.',
  },
  {
    icon: Flame,
    title: 'Authentic Maharashtrian Flavours',
    description:
      'Enjoy regional favourites like Shevga Handi Kala Masala, Aloo Wadi, Kothimbir Wadi and Ukadiche Modak.',
  },
  {
    icon: Users,
    title: 'Family-Friendly Dining',
    description:
      'Comfortable casual dining crafted for relaxed family lunches, dinners and weekend get-togethers.',
  },
  {
    icon: ShoppingBag,
    title: 'Dine-in & Takeaway',
    description:
      'Visit us in Ravet or message us on WhatsApp to enquire about takeaway preparation and pickup.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-t border-[#263D2D]/10 bg-[#FAF5EB] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#A84D2B]">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.18] tracking-[-0.015em] text-[#263D2D] sm:text-4xl">
            Honest Flavours, Served with Care
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col rounded-lg border border-[#263D2D]/12 bg-[#F4EBD8]/55 p-6 transition-colors duration-200 hover:border-[#D6A94E]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#263D2D] text-[#D6A94E]">
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-[#263D2D]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#585547]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
