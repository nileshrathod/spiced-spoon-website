/**
 * ============================================================================
 * SPICED SPOON — MENU DATA
 * ============================================================================
 * Add confirmed dishes, descriptions, prices, and local image paths below.
 *
 * IMPORTANT:
 * - Only publish confirmed dish names, descriptions, and prices.
 * - Image paths should reference files inside `public/images/food/`
 *   (for example: 'images/food/simmered-spice-bowl.jpg').
 * - Leave `price` as `null` if a dish price has not yet been published.
 */

export type MenuCategoryId = 'all' | 'starters' | 'mains' | 'sides' | 'desserts' | 'drinks';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  summary: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description?: string;
  price?: string | null;
  imagePath?: string;
  imageAlt?: string;
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'all',
    label: 'All Categories',
    summary: 'Complete overview of Spiced Spoon menu sections.',
  },
  {
    id: 'starters',
    label: 'Starters',
    summary: 'Opening plates and small bites will be listed here once announced.',
  },
  {
    id: 'mains',
    label: 'Main Courses',
    summary: 'Signature kitchen mains and freshly prepared plates.',
  },
  {
    id: 'sides',
    label: 'Snacks & Sides',
    summary: 'Accompaniments, breads, and quick snacks.',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    summary: 'House sweets and finished plates.',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    summary: 'Warm beverages and chilled refreshments.',
  },
];

/**
 * Published Menu Items
 * --------------------
 * Currently empty while Spiced Spoon prepares its official menu release.
 * To add a dish, uncomment or add an object matching the MenuItem interface:
 *
 * {
 *   id: 'sample-dish-1',
 *   name: 'Confirmed Dish Name',
 *   category: 'mains',
 *   description: 'Verified short description of the dish.',
 *   price: '$16.00',
 *   imagePath: 'images/food/simmered-spice-bowl.jpg',
 *   imageAlt: 'Confirmed Dish Name served in a stoneware bowl',
 * }
 */
export const menuItems: MenuItem[] = [];
