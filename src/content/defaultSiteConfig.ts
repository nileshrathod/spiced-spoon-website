import type {CmsSiteConfig, GalleryAlbum} from '../types/cms';
import {announcements} from './announcements';
import {galleryPhotos} from './galleryData';
import {menuCategories, menuItems} from './menuData';
import {siteContent} from './siteContent';
import {THEME_PRESETS} from './themePresets';

const albumMapping: Record<string, GalleryAlbum> = {
  'spiced-table-spread': 'Restaurant Interior',
  'slow-simmered-bowl': 'Food and Dishes',
  'whole-spice-aromatics': 'Menu Highlights',
  'evening-gathering-table': 'Special Events',
  'spiced-tea-hospitality': 'Drinks and Beverages',
};

export const DEFAULT_SITE_CONFIG: CmsSiteConfig = {
  schemaVersion: 2,
  updatedAt: '2026-12-04T00:00:00.000Z',
  theme: {...THEME_PRESETS[0].config},

  pricingDisplay: {
    mode: 'both',
    showSpecialPrices: true,
    autoHideAfterEventEnd: true,
    defaultPromoStartDate: '',
    defaultPromoEndDate: '2026-12-06',
  },

  openingAnnouncement: {
    enabled: true,
    badgeText: 'The Perfect Pinch of Spice',
    headline: 'Spiced Spoon: Opening Day Specials!',
    tagline: 'Deliciously Diverse',
    subheadline:
      'Join us for our opening celebration and enjoy special prices on delicious Indian snacks and beverages!',
    eventDateIso: '2026-12-06',
    eventDateLabel: 'Sunday, December 6, 2026',
    eventTimeLabel: '10:00 AM to 6:00 PM',
    address: '2104A Grant Road, Regina, Saskatchewan',
    phone: '306-351-2130',
    whatsapp: '306-351-2130',
    primaryCtaLabel: 'Explore Our Menu',
    primaryCtaTarget: '#menu',
    secondaryCtaLabel: 'Get Directions',
  },

  homepage: {
    eyebrow: siteContent.hero.eyebrow,
    headline: siteContent.hero.headline,
    description: siteContent.hero.description,
    heroImagePath: siteContent.hero.imagePath,
    heroImageAlt: siteContent.hero.imageAlt,
    heroLocalMediaId: null,
    primaryCtaLabel: siteContent.hero.primaryCtaLabel,
    primaryCtaTarget: '#menu',
    secondaryCtaLabel: siteContent.hero.secondaryCtaLabel,
    secondaryCtaTarget:
      siteContent.contact.mapsUrl || siteContent.contact.cityMapsFallbackUrl,
    showPromotionalBanner: false,
    promotionalBannerText: '',
    promotionalBannerLinkLabel: 'View Specials',
    promotionalBannerLinkUrl: '#menu',
    showFeaturedMenuOnHome: true,
    showFeaturedEventsOnHome: true,
    showOpeningAnnouncementBanner: true,
    openingAnnouncementText:
      'Opening Day Specials on Sunday, December 6, 2026 (10:00 AM – 6:00 PM) at 2104A Grant Road, Regina, SK.',
    aboutHeading: siteContent.about.heading,
    aboutLead: siteContent.about.lead,
    aboutParagraphs: [...siteContent.about.paragraphs],
    aboutImagePath: siteContent.about.imagePath,
    aboutImageAlt: siteContent.about.imageAlt,
    aboutLocalMediaId: null,
    aboutHighlights: siteContent.about.highlights.map((h) => ({...h})),
    footerSummary: siteContent.footer.summary,
  },

  business: {
    businessName: siteContent.businessName,
    cityRegion: siteContent.cityRegion,
    logoPath: siteContent.logoPath,
    logoAlt: siteContent.logoAlt,
    logoLocalMediaId: null,
    streetAddress: siteContent.contact.streetAddress,
    mapsUrl: siteContent.contact.mapsUrl,
    openingHours: siteContent.contact.openingHours.map((row) => ({...row})),
  },

  contact: {
    heading: 'Visit or Contact Spiced Spoon',
    intro:
      'Visit us at 2104A Grant Road in Regina, Saskatchewan, or call/WhatsApp 306-351-2130 for menu inquiries and Opening Day updates.',
    phone: siteContent.contact.phone,
    whatsapp: siteContent.contact.whatsapp,
    email: siteContent.contact.email,
    cityMapsFallbackUrl: siteContent.contact.cityMapsFallbackUrl,
  },

  social: {
    instagramUrl: siteContent.social.instagramUrl,
    instagramHandle: siteContent.social.instagramHandle,
    facebookUrl: siteContent.social.facebookUrl,
    facebookLabel: siteContent.social.facebookLabel,
    youtubeUrl: '',
    extraLinks: [],
  },

  websiteSettings: {
    seoTitle: 'Spiced Spoon — Indian Snacks & Beverages in Regina, SK',
    seoDescription:
      'Spiced Spoon at 2104A Grant Road, Regina, Saskatchewan. Explore our Opening Day Specials on Vada Pav, Kathi Roll, Pani Puri, Indian Tea, Mango Lassi, Cold Cocoa, and combo deals.',
    enableVisitorThemeToggle: true,
    followVisitorOsTheme: false,
    showPdfMenuSection: true,
    showEventsSection: true,
  },

  menuCategories: menuCategories
    .filter((cat) => cat.id !== 'all')
    .map((cat, idx) => ({
      id: cat.id,
      label: cat.label,
      summary: cat.summary,
      displayOrder: idx + 1,
    })),

  menuItems: menuItems.map((item, idx) => ({
    id: item.id,
    name: item.name,
    categoryId: item.category,
    description: item.description,
    regularPrice: item.regularPrice,
    specialPrice: item.specialPrice,
    isSpecialActive: item.isSpecialActive,
    specialStartDate: item.specialStartDate,
    specialEndDate: item.specialEndDate,
    isCombo: item.isCombo,
    imagePath: item.imagePath,
    imageAlt: item.imageAlt,
    localMediaId: null,
    dietary: 'veg',
    available: true,
    featured: Boolean(item.featured),
    displayOrder: idx + 1,
  })),

  pdfMenus: [],

  galleryPhotos: galleryPhotos.map((photo, idx) => ({
    id: photo.id,
    title: photo.title,
    caption: photo.caption,
    description: photo.caption,
    imagePath: photo.imagePath,
    alt: photo.alt,
    album: albumMapping[photo.id] ?? 'Food and Dishes',
    featured: idx < 3,
    displayOrder: idx + 1,
    aspect: photo.aspect,
    isPreviewPlaceholder: photo.isPreviewPlaceholder,
    localMediaId: null,
  })),

  events: [
    {
      id: 'opening-day-dec-6-2026',
      title: 'Spiced Spoon Opening Day Celebration',
      dateLabel: 'Sunday, December 6, 2026 · 10:00 AM – 6:00 PM',
      location: '2104A Grant Road, Regina, SK',
      description:
        'Celebrate our opening day with special introductory CAD prices on Vada Pav, Kathi Roll, Pani Puri, hot tea & coffee, cold drinks, and Opening Combo Deals.',
      imagePath: 'images/food/hero-spiced-table.jpg',
      imageAlt: 'Spiced Spoon Opening Day spread',
      localMediaId: null,
      linkUrl: '#menu',
      linkLabel: 'View Opening Specials',
      featured: true,
      published: true,
      displayOrder: 1,
    },
  ],

  announcements: announcements.map((ann, idx) => ({
    id: ann.id,
    title: ann.title,
    dateLabel: ann.dateLabel ?? '',
    summary: ann.summary,
    imagePath: ann.imagePath ?? null,
    imageAlt: ann.imageAlt ?? ann.title,
    localMediaId: null,
    linkUrl: ann.linkUrl ?? '',
    linkLabel: ann.linkLabel ?? 'Learn more',
    featured: true,
    published: true,
    displayOrder: idx + 1,
  })),
};
