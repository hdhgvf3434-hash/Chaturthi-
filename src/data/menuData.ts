/**
 * Structured menu data kept separate from UI components so dishes and
 * categories can be updated easily without touching layout code.
 *
 * NOTE: Prices, portion sizes, and unverified ingredient descriptions are
 * intentionally omitted until confirmed by the restaurant owner.
 */

import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export interface MenuDish {
  name: string;
  /** Highlights house-recommended specialities */
  recommended?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  shortName: string;
  isSignature?: boolean;
  /** Optional representative photograph for featured categories */
  image?: string;
  imageAlt?: string;
  dishes: MenuDish[];
}

export interface FeaturedSpotlight {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  image: string;
  imageAlt: string;
  isRecommended?: boolean;
}

export const FEATURED_SPOTLIGHTS: FeaturedSpotlight[] = [
  {
    id: 'shevga-handi',
    title: 'Shevga Handi Kala Masala',
    subtitle: 'Maharashtrian Specialities',
    categoryId: 'maharashtrian-specialities',
    image: RESTAURANT_CONFIG.images.shevgaHandi,
    imageAlt: 'Representative photograph of Shevga Handi Kala Masala served in a clay pot',
    isRecommended: true,
  },
  {
    id: 'ukadiche-modak',
    title: 'Ukadiche Modak',
    subtitle: 'Desserts',
    categoryId: 'desserts',
    image: RESTAURANT_CONFIG.images.ukadicheModak,
    imageAlt: 'Representative photograph of freshly steamed Ukadiche Modak on a banana leaf',
    isRecommended: true,
  },
  {
    id: 'paneer-favourites',
    title: 'Paneer Main Course',
    subtitle: '17 Vegetarian Classics',
    categoryId: 'paneer-main-course',
    image: RESTAURANT_CONFIG.images.paneerButterMasala,
    imageAlt: 'Representative photograph of Paneer Butter Masala with butter garlic naan',
  },
  {
    id: 'indo-chinese',
    title: 'Indo-Chinese Favourites',
    subtitle: 'Starters, Rice & Noodles',
    categoryId: 'chinese-starters',
    image: RESTAURANT_CONFIG.images.indoChinese,
    imageAlt: 'Representative photograph of Paneer Chilli, Veg Manchurian and Hakka Noodles',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'maharashtrian-specialities',
    name: 'Maharashtrian Specialities',
    shortName: 'Maharashtrian',
    isSignature: true,
    image: RESTAURANT_CONFIG.images.shevgaHandi,
    imageAlt: 'Representative serving of Maharashtrian Shevga Handi Kala Masala in a clay handi',
    dishes: [
      { name: 'Shevga Handi Kala Masala', recommended: true },
      { name: 'Shevga Kala Masala Fry' },
      { name: 'Veg Handi Kala Masala' },
      { name: 'Aloo Wadi' },
      { name: 'Kothimbir Wadi' },
      { name: 'Akha Masoor' },
      { name: 'Mataki Fry' },
      { name: 'Pitla' },
    ],
  },
  {
    id: 'tandoori-starters',
    name: 'Tandoori Starters',
    shortName: 'Tandoori',
    dishes: [
      { name: 'Paneer Angara Kabab' },
      { name: 'Paneer Malai Tikka' },
      { name: 'Paneer Tikka Kabab' },
      { name: 'Paneer Banjara Kabab' },
      { name: 'Veg Seekh Kabab' },
      { name: 'Mushroom Tikka Kabab' },
    ],
  },
  {
    id: 'chinese-starters',
    name: 'Chinese Starters',
    shortName: 'Chinese Starters',
    image: RESTAURANT_CONFIG.images.indoChinese,
    imageAlt: 'Representative serving of Indo-Chinese vegetarian starters and noodles',
    dishes: [
      { name: 'Veg Crispy' },
      { name: 'Baby Corn Chilli' },
      { name: 'Paneer Sathe' },
      { name: 'Veg 65' },
      { name: 'Veg Manchurian' },
      { name: 'Paneer Hot Pan' },
      { name: 'Paneer 65' },
      { name: 'Paneer Chilli' },
      { name: 'Paneer Crispy' },
      { name: 'Mushroom Chilli' },
      { name: 'Paneer Manchurian' },
    ],
  },
  {
    id: 'chinese-soups',
    name: 'Chinese Soups',
    shortName: 'Soups',
    dishes: [
      { name: 'Cream of Palak Soup' },
      { name: 'Sweet Corn Soup' },
      { name: 'Veg Manchow Soup' },
      { name: 'Veg Clear Soup' },
      { name: 'Cream of Tomato Soup' },
      { name: 'Hot and Sour Soup' },
    ],
  },
  {
    id: 'paneer-main-course',
    name: 'Paneer Main Course',
    shortName: 'Paneer Mains',
    image: RESTAURANT_CONFIG.images.paneerButterMasala,
    imageAlt: 'Representative serving of Paneer Butter Masala alongside butter garlic naan',
    dishes: [
      { name: 'Chaturthi Special Paneer' },
      { name: 'Paneer Makhanwala' },
      { name: 'Palak Paneer' },
      { name: 'Paneer Kadai' },
      { name: 'Paneer Masala' },
      { name: 'Paneer Toofani' },
      { name: 'Shahi Paneer' },
      { name: 'Paneer Butter Masala' },
      { name: 'Paneer Handi' },
      { name: 'Paneer Bhurji' },
      { name: 'Paneer Angara Masala' },
      { name: 'Paneer Chatpata' },
      { name: 'Paneer Patiyala' },
      { name: 'Paneer Tava' },
      { name: 'Paneer Tikka Masala' },
      { name: 'Mutter Paneer Masala' },
      { name: 'Paneer Rajwadi' },
    ],
  },
  {
    id: 'indian-veg-main-course',
    name: 'Indian Veg Main Course',
    shortName: 'Veg Mains',
    dishes: [
      { name: 'Kaju Masala' },
      { name: 'Kaju Curry' },
      { name: 'Malai Kofta' },
      { name: 'Veg Chilli Mili' },
      { name: 'Daal Kolhapuri' },
      { name: 'Methi Mutter Malai' },
      { name: 'Aloo Mutter' },
      { name: 'Plain Palak' },
      { name: 'Veg Tiranga' },
      { name: 'Veg Kadai' },
      { name: 'Shev Bhaji Tomato' },
      { name: 'Shev Bhaji' },
      { name: 'Lahsuni Palak' },
      { name: 'Mix Veg' },
      { name: 'Green Peas Masala' },
      { name: 'Veg Maharaja' },
      { name: 'Daal Palak' },
      { name: 'Veg Tava' },
      { name: 'Butter Daal Fry' },
      { name: 'Daal Tadka' },
      { name: 'Daal Fry' },
      { name: 'Bhindi Fry' },
      { name: 'Aloo Jeera' },
      { name: 'Lasuni Methi' },
      { name: 'Veg Hyderabadi' },
      { name: 'Veg Bhoona' },
      { name: 'Aloo Gobi' },
      { name: 'Methi Masala' },
      { name: 'Veg Maratha' },
      { name: 'Veg Lahori' },
      { name: 'Veg Chatpata' },
      { name: 'Baingan Masala' },
      { name: 'Veg Toofani' },
      { name: 'Veg Kheema' },
      { name: 'Veg Patiyala' },
      { name: 'Veg Handi' },
      { name: 'Veg Kolhapuri' },
    ],
  },
  {
    id: 'mushroom-main-course',
    name: 'Mushroom Main Course',
    shortName: 'Mushroom',
    dishes: [
      { name: 'Mushroom Butter Masala' },
      { name: 'Mushroom Kadhai' },
      { name: 'Mushroom Kaju Masala' },
      { name: 'Mushroom Masala' },
      { name: 'Mushroom Handi' },
      { name: 'Mushroom Tikka Masala' },
    ],
  },
  {
    id: 'indian-breads',
    name: 'Indian Breads',
    shortName: 'Breads',
    dishes: [
      { name: 'Roti' },
      { name: 'Butter Roti' },
      { name: 'Wheat Roti' },
      { name: 'Butter Wheat Roti' },
      { name: 'Naan' },
      { name: 'Butter Naan' },
      { name: 'Garlic Naan' },
      { name: 'Butter Garlic Naan' },
      { name: 'Cheese Garlic Naan' },
      { name: 'Kulcha' },
      { name: 'Lachha Paratha' },
      { name: 'Aloo Paratha' },
      { name: 'Stuff Paratha' },
      { name: 'Mix Veg Paratha' },
      { name: 'Paneer Paratha' },
    ],
  },
  {
    id: 'rice-khajana',
    name: 'Rice Khajana',
    shortName: 'Rice',
    dishes: [
      { name: 'Steam Rice' },
      { name: 'Jeera Rice' },
      { name: 'Curd Rice' },
      { name: 'Masala Rice' },
      { name: 'Biryani Rice' },
      { name: 'Daal Khichdi' },
      { name: 'Daal Khichdi Tadka' },
      { name: 'Palak Khichdi' },
      { name: 'Veg Pulao' },
      { name: 'Kaju Paneer Pulao' },
      { name: 'Tawa Pulao' },
      { name: 'Veg Biryani' },
      { name: 'Veg Dum Biryani' },
      { name: 'Veg Hyderabadi Biryani' },
      { name: 'Paneer Biryani' },
    ],
  },
  {
    id: 'chinese-rice-noodles',
    name: 'Chinese Rice & Noodles',
    shortName: 'Rice & Noodles',
    image: RESTAURANT_CONFIG.images.indoChinese,
    imageAlt: 'Representative serving of vegetarian Hakka noodles and Indo-Chinese dishes',
    dishes: [
      { name: 'Veg Fried Rice' },
      { name: 'Veg Schezwan Fried Rice' },
      { name: 'Veg Triple Schezwan Fried Rice' },
      { name: 'Veg Hong Kong Rice' },
      { name: 'Mushroom Fried Rice' },
      { name: 'Mushroom Schezwan Rice' },
      { name: 'Veg Hakka Noodles' },
      { name: 'Veg Schezwan Noodles' },
      { name: 'Veg Triple Schezwan Noodles' },
    ],
  },
  {
    id: 'raita-salad-papad',
    name: 'Raita, Salad & Papad',
    shortName: 'Sides & Salad',
    dishes: [
      { name: 'Plain Curd' },
      { name: 'Mix Veg Raita' },
      { name: 'Boondi Raita' },
      { name: 'Pineapple Raita' },
      { name: 'Green Salad' },
      { name: 'Tomato Salad' },
      { name: 'Cucumber Salad' },
      { name: 'Fry Papad' },
      { name: 'Roasted Papad' },
      { name: 'Masala Papad' },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    shortName: 'Desserts',
    image: RESTAURANT_CONFIG.images.ukadicheModak,
    imageAlt: 'Representative serving of steamed Ukadiche Modak on a green banana leaf',
    dishes: [
      { name: 'Ukadiche Modak', recommended: true },
      { name: 'Gulab Jamun' },
    ],
  },
  {
    id: 'cold-drinks',
    name: 'Cold Drinks',
    shortName: 'Drinks',
    dishes: [
      { name: 'Solkadhi' },
      { name: 'Taak' },
      { name: 'Masala Taak' },
      { name: 'Lassi' },
      { name: 'Bisleri' },
    ],
  },
];

export const TOTAL_DISH_COUNT = MENU_CATEGORIES.reduce(
  (sum, category) => sum + category.dishes.length,
  0
);
