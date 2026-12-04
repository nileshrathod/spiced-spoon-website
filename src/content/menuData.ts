/**
 * ============================================================================
 * SPICED SPOON — MENU DATA (CAD)
 * ============================================================================
 * Authoritative product & combo catalog matching the Opening-Day flyer and
 * confirmed business specifications for 2104A Grant Road, Regina, SK.
 */

export type MenuCategoryId =
  | 'all'
  | 'indian-snacks'
  | 'hot-beverages'
  | 'cold-beverages'
  | 'opening-combos';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  summary: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  regularPrice: number;
  specialPrice: number | null;
  isSpecialActive: boolean;
  specialStartDate: string | null;
  specialEndDate: string | null;
  isCombo: boolean;
  imagePath: string;
  imageAlt: string;
  featured?: boolean;
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'all',
    label: 'All Categories',
    summary: 'Complete Spiced Spoon menu featuring snacks, hot drinks, and cold refreshments.',
  },
  {
    id: 'indian-snacks',
    label: 'Indian Snacks',
    summary: 'Warm street-style Vada Pav, spiced Kathi Rolls, and crisp Pani Puri.',
  },
  {
    id: 'hot-beverages',
    label: 'Hot Beverages',
    summary: 'Freshly brewed Indian Tea, comforting Bournvita malt drink, and hot Coffee.',
  },
  {
    id: 'cold-beverages',
    label: 'Cold Beverages',
    summary: 'Chilled 12 oz Cold Cocoa and creamy Mango Lassi.',
  },
  {
    id: 'opening-combos',
    label: 'Opening Combo Deals',
    summary: 'Value snack + chilled 12 oz beverage pairings prepared fresh to order.',
  },
];

export const menuItems: MenuItem[] = [
  {
    id: 'vada-pav',
    name: 'Vada Pav (2 Pieces)',
    category: 'indian-snacks',
    description: 'Potato fritters served in soft buns with flavourful chutneys.',
    regularPrice: 7.99,
    specialPrice: 4.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/vada-pav.png',
    imageAlt: 'Two Vada Pav potato fritter sliders in soft buns with chutneys',
    featured: true,
  },
  {
    id: 'kathi-roll',
    name: 'Kathi Roll (1 Piece)',
    category: 'indian-snacks',
    description: 'A soft wrap filled with a delicious, spiced Indian-style filling.',
    regularPrice: 8.99,
    specialPrice: 5.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/kathi-roll.png',
    imageAlt: 'Spiced Indian-style Kathi Roll wrap with herbs and vegetables',
    featured: true,
  },
  {
    id: 'pani-puri',
    name: 'Pani Puri',
    category: 'indian-snacks',
    description:
      'Crispy, hollow puris filled with potato masala and served with tangy, spiced flavoured water. Includes 20 puris, 12 oz pani, and 8 oz masala.',
    regularPrice: 12.99,
    specialPrice: 8.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/pani-puri.png',
    imageAlt: 'Crispy hollow Pani Puri shells with spiced potato masala and tangy pani water',
    featured: true,
  },
  {
    id: 'indian-tea',
    name: 'Indian Tea',
    category: 'hot-beverages',
    description: 'Traditional milk tea brewed with tea leaves and aromatic spices.',
    regularPrice: 2.49,
    specialPrice: 1.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/indian-tea.png',
    imageAlt: 'Cup of hot spiced Indian milk tea in white porcelain saucer',
  },
  {
    id: 'bournvita',
    name: 'Bournvita',
    category: 'hot-beverages',
    description: 'A warm, chocolate-flavoured malt drink.',
    regularPrice: 3.49,
    specialPrice: 2.49,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/bournvita.png',
    imageAlt: 'Warm glass mug of chocolate-flavoured Bournvita malt drink',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    category: 'hot-beverages',
    description: 'Freshly prepared hot coffee.',
    regularPrice: 3.49,
    specialPrice: 2.49,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/coffee.png',
    imageAlt: 'Freshly prepared hot black coffee in a ceramic cup and saucer',
  },
  {
    id: 'cold-cocoa',
    name: 'Cold Cocoa (12 oz)',
    category: 'cold-beverages',
    description: 'A chilled, creamy chocolate drink.',
    regularPrice: 6.99,
    specialPrice: 5.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/cold-cocoa.png',
    imageAlt: 'Chilled 12 oz glass of creamy Cold Cocoa topped with chocolate shavings',
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi (12 oz)',
    category: 'cold-beverages',
    description: 'A refreshing, creamy mango and yogurt drink.',
    regularPrice: 4.99,
    specialPrice: 3.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: false,
    imagePath: 'images/food/mango-lassi.png',
    imageAlt: 'Refreshing 12 oz glass of Mango Lassi with diced ripe mango',
  },
  {
    id: 'combo-vada-cocoa',
    name: 'Vada Pav (2) + Cold Cocoa',
    category: 'opening-combos',
    description: 'Two Vada Pav potato fritter buns paired with a chilled 12 oz Cold Cocoa.',
    regularPrice: 13.49,
    specialPrice: 9.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: true,
    imagePath: 'images/food/combo-vada-cocoa.png',
    imageAlt: 'Vada Pav (2 pieces) served alongside a 12 oz glass of Cold Cocoa',
  },
  {
    id: 'combo-vada-lassi',
    name: 'Vada Pav (2) + Mango Lassi',
    category: 'opening-combos',
    description: 'Two Vada Pav potato fritter buns paired with a 12 oz Mango Lassi.',
    regularPrice: 11.99,
    specialPrice: 7.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: true,
    imagePath: 'images/food/combo-vada-lassi.png',
    imageAlt: 'Vada Pav (2 pieces) served alongside a 12 oz glass of Mango Lassi',
  },
  {
    id: 'combo-kathi-cocoa',
    name: 'Kathi Roll (1) + Cold Cocoa',
    category: 'opening-combos',
    description: 'One spiced Kathi Roll wrap paired with a chilled 12 oz Cold Cocoa.',
    regularPrice: 14.99,
    specialPrice: 10.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: true,
    imagePath: 'images/food/combo-kathi-cocoa.png',
    imageAlt: 'One Kathi Roll wrap served alongside a 12 oz glass of Cold Cocoa',
  },
  {
    id: 'combo-kathi-lassi',
    name: 'Kathi Roll (1) + Mango Lassi',
    category: 'opening-combos',
    description: 'One spiced Kathi Roll wrap paired with a 12 oz Mango Lassi.',
    regularPrice: 13.99,
    specialPrice: 9.99,
    isSpecialActive: true,
    specialStartDate: null,
    specialEndDate: '2026-12-06',
    isCombo: true,
    imagePath: 'images/food/combo-kathi-lassi.png',
    imageAlt: 'One Kathi Roll wrap served alongside a 12 oz glass of Mango Lassi',
  },
];
