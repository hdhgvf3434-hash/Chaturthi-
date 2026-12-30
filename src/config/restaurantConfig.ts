/**
 * Central business configuration for Chaturthi Pure Veg.
 * Update details in this single file to customize phone numbers,
 * verified Google Maps URLs, review counts, hours, or white-label branding.
 */

export interface RestaurantConfig {
  name: string;
  shortName: string;
  tagline: string;
  footerTagline: string;
  positioning: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappMessages: {
    general: string;
    menu: string;
    order: string;
    dishPrefix: string;
  };
  zomatoUrl: string;
  address: {
    line1: string;
    line2: string;
    short: string;
    full: string;
    pincode: string;
    locality: string;
    region: string;
  };
  hours: {
    days: string;
    time: string;
    full: string;
  };
  pricePositioning: {
    range: string;
    note: string;
  };
  googleRating: {
    score: string;
    /**
     * Editable review count — leave empty string until verified by the owner
     * so unverified numbers are never published.
     */
    reviewCount: string;
    note: string;
  };
  maps: {
    /**
     * Exact search query scoped to the Ravet branch near Shell Petrol Pump.
     * Replace embedUrl / directionsUrl with the owner's exact Google Maps
     * Place share URL once confirmed from Google Business Profile.
     */
    embedUrl: string;
    directionsUrl: string;
  };
  services: string[];
  amenities: string[];
  hero: {
    headline: string;
    supportingText: string;
    infoStrip: string[];
  };
  about: {
    headline: string;
    description: string;
    highlights: {
      title: string;
      detail: string;
    }[];
  };
  images: {
    hero: string;
    about: string;
    shevgaHandi: string;
    paneerButterMasala: string;
    indoChinese: string;
    ukadicheModak: string;
  };
  disclaimers: {
    photos: string;
    menuPricing: string;
    whatsappOrder: string;
  };
}

const RAVET_LOCATION_QUERY =
  'Hotel Chaturthi Pure Veg, near Shell Petrol Pump, Ravet, Pimpri-Chinchwad, Maharashtra 412101';

export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: 'Chaturthi Pure Veg',
  shortName: 'CHATURTHI PURE VEG',
  tagline: '100% Pure Vegetarian Family Dining',
  footerTagline: 'Serving pure vegetarian favourites in Ravet.',
  positioning: 'Authentic Maharashtrian, North Indian & Indo-Chinese Vegetarian Cuisine',

  phoneDisplay: '+91 96998 02208',
  phoneHref: 'tel:+919699802208',
  whatsappNumber: '919699802208',

  whatsappMessages: {
    general: 'Hello Chaturthi Pure Veg! I would like to know more about your restaurant.',
    menu: 'Hello! I would like to enquire about your menu.',
    order:
      'Hello Chaturthi Pure Veg! I would like to place a takeaway order. Please share the ordering details.',
    dishPrefix: 'Hello Chaturthi Pure Veg! I would like to enquire about ',
  },

  zomatoUrl: 'https://zomato.onelink.me/xqzv/274yzb54',

  address: {
    line1: 'Hotel Chaturthi Pure Veg, near Shell Petrol Pump',
    line2: 'Ravet, Pimpri-Chinchwad, Maharashtra 412101',
    short: 'Ravet, Pimpri-Chinchwad, Maharashtra 412101.',
    full: 'Hotel Chaturthi Pure Veg, near Shell Petrol Pump, Ravet, Pimpri-Chinchwad, Maharashtra 412101.',
    pincode: '412101',
    locality: 'Ravet, Pimpri-Chinchwad',
    region: 'Maharashtra',
  },

  hours: {
    days: 'Monday to Sunday',
    time: '11:30 AM – 1:00 AM',
    full: 'Monday to Sunday: 11:30 AM – 1:00 AM',
  },

  pricePositioning: {
    range: '₹200–₹400 per person',
    note: 'Approximate spend (please confirm at the restaurant)',
  },

  googleRating: {
    score: '4.7',
    // Editable field: set verified review count string e.g. '1,250+' after owner confirmation
    reviewCount: '',
    note: 'Google rating',
  },

  maps: {
    embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
      RAVET_LOCATION_QUERY
    )}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      RAVET_LOCATION_QUERY
    )}`,
  },

  services: ['Dine-in', 'Takeaway', 'WhatsApp enquiries'],

  amenities: [
    'Free parking',
    'Family-friendly environment',
    'Jain food options (confirm specific availability)',
  ],

  hero: {
    headline: 'A Taste of Tradition, Served Fresh.',
    supportingText:
      'Discover authentic Maharashtrian flavours, delicious North Indian classics and irresistible vegetarian favourites at Chaturthi Pure Veg, Ravet.',
    infoStrip: ['100% Pure Vegetarian', 'Family Dining', 'Dine-in & Takeaway'],
  },

  about: {
    headline: 'Good Food. Warm Hospitality. Pure Vegetarian.',
    description:
      'Welcome to Chaturthi Pure Veg, where traditional Indian flavours meet the comfort of everyday family dining. From Maharashtrian specialities to North Indian favourites and Indo-Chinese delights, discover a menu prepared for every craving.',
    highlights: [
      {
        title: 'Pure vegetarian kitchen',
        detail: 'Every dish on our menu is 100% pure vegetarian.',
      },
      {
        title: 'Maharashtrian specialities',
        detail: 'Traditional kala masala handis, wadis, pitla and steamed modaks.',
      },
      {
        title: 'Family-friendly dining',
        detail: 'Welcoming seating suited for everyday meals and weekend gatherings.',
      },
      {
        title: 'Dine-in & takeaway',
        detail: 'Join us near Shell Petrol Pump, Ravet, or enquire on WhatsApp for takeaway.',
      },
      {
        title: 'Jain food options',
        detail: 'Available on select dishes — please confirm availability with our staff.',
      },
    ],
  },

  images: {
    hero: '/src/assets/images/hero_indian_veg_feast_1798479764395.jpg',
    about: '/src/assets/images/about_maharashtrian_thali_1798479765647.jpg',
    shevgaHandi: '/src/assets/images/dish_shevga_handi_1798479766779.jpg',
    paneerButterMasala: '/src/assets/images/dish_paneer_butter_masala_1798479766259.jpg',
    indoChinese: '/src/assets/images/dish_indo_chinese_1798479767732.jpg',
    ukadicheModak: '/src/assets/images/dish_ukadiche_modak_1798479766770.jpg',
  },

  disclaimers: {
    photos: 'Food photographs shown are representative serving suggestions.',
    menuPricing:
      'Prices and dish availability are confirmed directly by the restaurant. Message us on WhatsApp or call us for current details.',
    whatsappOrder:
      'Clicking WhatsApp opens a direct chat with the restaurant — online ordering is not automated.',
  },
};

/**
 * Builds a properly encoded WhatsApp chat URL with a pre-filled message.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildDishEnquiryUrl(dishName: string): string {
  return buildWhatsAppUrl(
    `${RESTAURANT_CONFIG.whatsappMessages.dishPrefix}${dishName}. Could you please share availability and current pricing?`
  );
}
