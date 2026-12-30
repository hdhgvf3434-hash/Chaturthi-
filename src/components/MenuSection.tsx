import { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  MessageCircle,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  RESTAURANT_CONFIG,
  buildDishEnquiryUrl,
  buildWhatsAppUrl,
} from '../config/restaurantConfig';
import {
  FEATURED_SPOTLIGHTS,
  MENU_CATEGORIES,
  MenuCategory,
  TOTAL_DISH_COUNT,
} from '../data/menuData';
import { PureVegIcon } from './PureVegIcon';
import { ResilientImage } from './ResilientImage';

const ALL_VIEW_ID = 'all-categories';

export function MenuSection() {
  // Default to Maharashtrian Specialities so the signature dishes shine first
  // without dumping all 147 dishes in a single long list.
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    MENU_CATEGORIES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedAccordions, setExpandedAccordions] = useState<Record<string, boolean>>({
    [MENU_CATEGORIES[0].id]: true,
  });

  const menuBrowserRef = useRef<HTMLDivElement>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Live search filters across ALL 147 dishes regardless of active tab
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return MENU_CATEGORIES.map((category) => ({
      ...category,
      dishes: category.dishes.filter((dish) =>
        dish.name.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((category) => category.dishes.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => searchResults.reduce((sum, cat) => sum + cat.dishes.length, 0),
    [searchResults]
  );

  const activeCategory: MenuCategory = useMemo(
    () =>
      MENU_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ??
      MENU_CATEGORIES[0],
    [selectedCategoryId]
  );

  const handleSelectCategory = (categoryId: string, scrollToBrowser = false) => {
    setSearchQuery('');
    setSelectedCategoryId(categoryId);
    if (categoryId !== ALL_VIEW_ID) {
      setExpandedAccordions((prev) => ({ ...prev, [categoryId]: true }));
    }
    if (scrollToBrowser && menuBrowserRef.current) {
      menuBrowserRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const toggleAccordion = (categoryId: string) => {
    setExpandedAccordions((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const menuEnquiryUrl = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappMessages.menu);

  return (
    <section
      id="menu"
      className="border-t border-[#263D2D]/10 bg-[#F4EBD8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#A84D2B]">
              Our Digital Menu
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#263D2D] sm:text-4xl">
              Crafted for Every Vegetarian Craving
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#585547]">
            <span className="inline-flex items-center gap-2 font-medium text-[#263D2D]">
              <PureVegIcon className="h-3.5 w-3.5" />
              <span>100% Pure Veg</span>
            </span>
            <span aria-hidden="true" className="text-[#D6A94E]">
              ·
            </span>
            <span className="tabular-nums">
              {MENU_CATEGORIES.length} categories
            </span>
            <span aria-hidden="true" className="text-[#D6A94E]">
              ·
            </span>
            <span className="tabular-nums">{TOTAL_DISH_COUNT} dishes</span>
          </div>
        </div>

        {/* Visual Featured Specialities Strip (4 curated photographs) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SPOTLIGHTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCategory(item.categoryId, true)}
              className="group flex flex-col overflow-hidden rounded-lg bg-[#FAF5EB] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#D6A94E]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#263D2D]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-[#585547]">
                    {item.subtitle}
                    {item.isRecommended && (
                      <>
                        <span aria-hidden="true" className="mx-1.5 text-[#D6A94E]">
                          ·
                        </span>
                        <span className="font-semibold text-[#A84D2B]">
                          Recommended
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#263D2D] group-hover:text-[#A84D2B]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-3 text-xs font-semibold text-[#263D2D] underline decoration-[#D6A94E] underline-offset-4 group-hover:text-[#A84D2B]">
                  View category
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Search & Interactive Menu Browser */}
        <div
          ref={menuBrowserRef}
          className="mt-12 scroll-mt-20 border-t border-[#263D2D]/15 pt-10"
        >
          {/* Search Input Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md">
              <label htmlFor="menu-search" className="sr-only">
                Search dishes by name
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#585547]"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes by name (e.g. Shevga, Paneer, Modak)"
                className="h-11 w-full rounded-md border border-[#263D2D]/20 bg-white pl-10 pr-10 text-sm text-[#292820] placeholder:text-[#585547]/70 transition-colors focus:border-[#263D2D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-[#585547] hover:bg-[#F4EBD8] hover:text-[#263D2D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#585547] sm:text-sm">
              {normalizedQuery ? (
                <span className="tabular-nums">
                  Showing <strong className="text-[#263D2D]">{totalMatches}</strong>{' '}
                  {totalMatches === 1 ? 'dish' : 'dishes'} for &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              ) : (
                <span>Select a category or search all dishes above.</span>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          {!normalizedQuery && (
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = selectedCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#263D2D] text-[#FAF5EB]'
                        : category.isSignature
                        ? 'border border-[#D6A94E] bg-[#FAF5EB] text-[#263D2D] hover:bg-[#E8DCC4]'
                        : 'border border-[#263D2D]/15 bg-[#FAF5EB] text-[#292820] hover:border-[#263D2D]/40 hover:bg-white'
                    }`}
                  >
                    <span>{category.name}</span>
                    <span
                      className={`ml-1.5 text-xs tabular-nums ${
                        isActive ? 'text-[#D6A94E]' : 'text-[#585547]'
                      }`}
                    >
                      ({category.dishes.length})
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === ALL_VIEW_ID}
                onClick={() => handleSelectCategory(ALL_VIEW_ID)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedCategoryId === ALL_VIEW_ID
                    ? 'bg-[#A84D2B] text-white'
                    : 'border border-[#263D2D]/25 bg-transparent text-[#263D2D] hover:bg-[#FAF5EB]'
                }`}
              >
                Browse All Categories
              </button>
            </div>
          )}

          {/* Menu Listing Panel */}
          <div className="mt-6">
            {normalizedQuery ? (
              searchResults.length > 0 ? (
                <div className="space-y-6">
                  {searchResults.map((category) => (
                    <CategoryPanel key={category.id} category={category} showHeaderImage={false} />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-[#263D2D]/15 bg-[#FAF5EB] px-6 py-12 text-center">
                  <p className="font-serif text-xl font-semibold text-[#263D2D]">
                    No matching dishes found
                  </p>
                  <p className="mt-2 text-sm text-[#585547]">
                    We couldn&rsquo;t find any dish matching &ldquo;{searchQuery.trim()}&rdquo;.
                    Try another keyword or clear your search to browse all 13 categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#263D2D] px-5 py-2 text-sm font-medium text-[#FAF5EB] transition-colors hover:bg-[#1B2D20]"
                  >
                    Clear search
                  </button>
                </div>
              )
            ) : selectedCategoryId === ALL_VIEW_ID ? (
              /* Expandable Accordion View across all 13 categories */
              <div className="divide-y divide-[#263D2D]/15 overflow-hidden rounded-lg border border-[#263D2D]/15 bg-[#FAF5EB]">
                {MENU_CATEGORIES.map((category) => {
                  const isExpanded = !!expandedAccordions[category.id];
                  return (
                    <div key={category.id}>
                      <button
                        type="button"
                        onClick={() => toggleAccordion(category.id)}
                        aria-expanded={isExpanded}
                        className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#F4EBD8]/60 sm:px-6"
                      >
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                          <span className="font-serif text-lg font-semibold text-[#263D2D] sm:text-xl">
                            {category.name}
                          </span>
                          <span className="text-xs text-[#585547] tabular-nums">
                            {category.dishes.length}{' '}
                            {category.dishes.length === 1 ? 'dish' : 'dishes'}
                          </span>
                          {category.isSignature && (
                            <span className="text-xs font-semibold text-[#A84D2B]">
                              · Signature Selection
                            </span>
                          )}
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#263D2D] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <div className="border-t border-[#263D2D]/10 px-5 pb-6 pt-4 sm:px-6">
                          <DishGrid dishes={category.dishes} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Single Selected Category Card with optional photograph */
              <CategoryPanel category={activeCategory} showHeaderImage />
            )}
          </div>

          {/* Transparent Pricing Notice & WhatsApp Menu Enquiry CTA */}
          <div className="mt-8 flex flex-col gap-5 rounded-lg bg-[#263D2D] p-6 text-[#FAF5EB] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-xl">
              <p className="font-serif text-xl font-semibold text-[#FAF5EB]">
                Questions about dishes, Jain options or takeaway?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F4EBD8]/85">
                {RESTAURANT_CONFIG.disclaimers.menuPricing}
              </p>
              <p className="mt-1 text-xs text-[#D6A94E]">
                {RESTAURANT_CONFIG.disclaimers.whatsappOrder}
              </p>
            </div>
            <a
              href={menuEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F4EBD8] px-5 py-2.5 text-sm font-semibold text-[#263D2D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          <p className="mt-3 text-center text-xs text-[#585547] sm:text-left">
            {RESTAURANT_CONFIG.disclaimers.photos}
          </p>
        </div>
      </div>
    </section>
  );
}

interface CategoryPanelProps {
  category: MenuCategory;
  showHeaderImage: boolean;
}

function CategoryPanel({ category, showHeaderImage }: CategoryPanelProps) {
  const showBanner = showHeaderImage && Boolean(category.image);

  return (
    <div
      className={`overflow-hidden rounded-lg bg-[#FAF5EB] ${
        category.isSignature
          ? 'border border-[#D6A94E]/75'
          : 'border border-[#263D2D]/12'
      }`}
    >
      {/* Category Header */}
      {showBanner ? (
        <div className="grid grid-cols-1 border-b border-[#263D2D]/10 md:grid-cols-12">
          <div className="flex flex-col justify-center p-6 md:col-span-7 md:p-8">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#585547]">
              <span className="inline-flex items-center gap-1.5 text-[#263D2D]">
                <PureVegIcon className="h-3.5 w-3.5" />
                <span>Pure Veg</span>
              </span>
              <span aria-hidden="true" className="text-[#D6A94E]">
                ·
              </span>
              <span className="tabular-nums">
                {category.dishes.length}{' '}
                {category.dishes.length === 1 ? 'item' : 'items'}
              </span>
              {category.isSignature && (
                <>
                  <span aria-hidden="true" className="text-[#D6A94E]">
                    ·
                  </span>
                  <span className="font-semibold text-[#A84D2B]">
                    House Speciality
                  </span>
                </>
              )}
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#263D2D] sm:text-3xl">
              {category.name}
            </h3>
            {category.isSignature && (
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#585547]">
                Our signature regional section featuring traditional Maharashtrian
                specialities — including the recommended Shevga Handi Kala Masala.
              </p>
            )}
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#263D2D] md:col-span-5 md:aspect-auto md:min-h-[200px]">
            <ResilientImage
              src={category.image!}
              alt={category.imageAlt ?? category.name}
              fallbackTitle={category.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#263D2D]/10 px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-serif text-2xl font-semibold text-[#263D2D]">
              {category.name}
            </h3>
            {category.isSignature && (
              <span className="text-xs font-semibold text-[#A84D2B]">
                House Speciality
              </span>
            )}
          </div>
          <span className="text-sm text-[#585547] tabular-nums">
            {category.dishes.length}{' '}
            {category.dishes.length === 1 ? 'dish' : 'dishes'}
          </span>
        </div>
      )}

      {/* Dish Listing Grid */}
      <div className="p-5 sm:p-8">
        <DishGrid dishes={category.dishes} />
      </div>
    </div>
  );
}

function DishGrid({ dishes }: { dishes: MenuCategory['dishes'] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-10 gap-y-1 md:grid-cols-2">
      {dishes.map((dish) => {
        const isRecommended = Boolean(dish.recommended);
        return (
          <li
            key={dish.name}
            className={`group flex min-h-[52px] items-center justify-between gap-3 border-b py-3 transition-colors ${
              isRecommended
                ? 'border-[#D6A94E]/60 bg-[#F4EBD8]/55 px-3 -mx-3 rounded-sm'
                : 'border-[#263D2D]/10'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <PureVegIcon className="h-3.5 w-3.5" />
              <div className="min-w-0">
                <span
                  className={`block text-[15px] leading-snug ${
                    isRecommended
                      ? 'font-semibold text-[#263D2D]'
                      : 'font-medium text-[#292820]'
                  }`}
                >
                  {dish.name}
                </span>
                {isRecommended && (
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#A84D2B]">
                    <Star className="h-3 w-3 shrink-0 fill-[#D6A94E] text-[#D6A94E]" aria-hidden="true" />
                    <span>Recommended Speciality</span>
                  </span>
                )}
              </div>
            </div>

            <a
              href={buildDishEnquiryUrl(dish.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${dish.name} on WhatsApp`}
              title={`Enquire about ${dish.name}`}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded px-2.5 text-xs font-medium text-[#263D2D]/75 transition-colors hover:bg-[#263D2D] hover:text-[#FAF5EB]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span className="hidden sm:inline">Enquire</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
