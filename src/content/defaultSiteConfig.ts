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
  schemaVersion: 1,
  updatedAt: '2026-12-04T00:00:00.000Z',
  theme: {...THEME_PRESETS[0].config},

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
    secondaryCtaTarget: '#gallery',
    showPromotionalBanner: false,
    promotionalBannerText: '',
    promotionalBannerLinkLabel: 'Learn more',
    promotionalBannerLinkUrl: '#whats-new',
    showFeaturedMenuOnHome: true,
    showFeaturedEventsOnHome: true,
    showOpeningAnnouncementBanner: false,
    openingAnnouncementText: '',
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
    heading: 'Connect with Spiced Spoon',
    intro:
      'Serving Regina, Saskatchewan, Canada. Verified street address, phone, and hours will be posted here as soon as our doors open.',
    phone: siteContent.contact.phone,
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
    seoTitle: 'Spiced Spoon — Newly Opening Food Business in Regina, SK',
    seoDescription:
      'Spiced Spoon is a newly opening local food business in Regina, Saskatchewan. Explore upcoming menu details, culinary previews, and official social updates.',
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
    description: item.description ?? '',
    price: item.price ?? null,
    imagePath: item.imagePath ?? null,
    imageAlt: item.imageAlt ?? item.name,
    localMediaId: null,
    dietary: 'unspecified',
    available: true,
    featured: idx < 3,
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

  events: [],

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
