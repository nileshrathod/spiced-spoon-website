/**
 * ============================================================================
 * SPICED SPOON — GALLERY PHOTOGRAPHS
 * ============================================================================
 * Add photographs to `public/images/food/` or `public/images/gallery/`,
 * then register them below.
 *
 * Set `isPreviewPlaceholder: false` once replaced with official photographs
 * published by Spiced Spoon.
 */

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imagePath: string;
  alt: string;
  aspect: 'wide' | 'standard';
  isPreviewPlaceholder: boolean;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'spiced-table-spread',
    title: 'Table & Spice Craft',
    caption: 'Preview culinary photography — ready to be replaced with official Spiced Spoon dining photos.',
    imagePath: 'images/food/hero-spiced-table.jpg',
    alt: 'Warm dining table spread with spiced ceramic bowls, fresh herbs, flatbread, and brass spice dishes',
    aspect: 'wide',
    isPreviewPlaceholder: true,
  },
  {
    id: 'slow-simmered-bowl',
    title: 'Stoneware Bowl Service',
    caption: 'Preview culinary photography — replace with official dish photography from @spicedspoon.',
    imagePath: 'images/food/simmered-spice-bowl.jpg',
    alt: 'Slow-simmered spiced dish in a matte charcoal stoneware bowl with fresh herbs and toasted seeds',
    aspect: 'standard',
    isPreviewPlaceholder: true,
  },
  {
    id: 'whole-spice-aromatics',
    title: 'Whole Spice Aromatics',
    caption: 'Preview culinary photography — handcrafted wooden spoon with cardamom, cinnamon, and dried chillies.',
    imagePath: 'images/gallery/handcrafted-spice-craft.jpg',
    alt: 'Handcrafted wooden tasting spoon next to cardamom pods, cinnamon, dried chillies, and ground spices',
    aspect: 'standard',
    isPreviewPlaceholder: true,
  },
  {
    id: 'evening-gathering-table',
    title: 'Shared Dining Hospitality',
    caption: 'Preview hospitality photography — replace with Spiced Spoon interior and table photographs.',
    imagePath: 'images/gallery/evening-dining-spread.jpg',
    alt: 'Guests gathered around an oak dining table with roasted dishes, fresh greens, and candlelight',
    aspect: 'standard',
    isPreviewPlaceholder: true,
  },
  {
    id: 'spiced-tea-service',
    title: 'Warm Beverage & Pastry Service',
    caption: 'Preview hospitality photography — spiced tea in ceramic cups alongside baked pastries.',
    imagePath: 'images/gallery/spiced-tea-hospitality.jpg',
    alt: 'Spiced tea served in matte ceramic cups with brass spoons and warm baked pastries on travertine',
    aspect: 'standard',
    isPreviewPlaceholder: true,
  },
];
