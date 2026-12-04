export type ThemePresetId =
  | 'light'
  | 'dark'
  | 'system'
  | 'warm-cream'
  | 'elegant'
  | 'modern-minimal'
  | 'custom';

export type ThemePolarityMode = 'light' | 'dark' | 'system';

export type ButtonStyleOption = 'rounded' | 'pill' | 'sharp';
export type CardStyleOption = 'bordered' | 'shadow' | 'tinted';
export type HeaderAppearanceOption = 'sticky-glass' | 'solid' | 'minimal';
export type FooterAppearanceOption = 'surface' | 'dark-contrast' | 'minimal';

export interface ThemeConfig {
  presetId: ThemePresetId;
  mode: ThemePolarityMode;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  surfaceAltColor: string;
  borderColor: string;
  textColor: string;
  textMutedColor: string;
  buttonStyle: ButtonStyleOption;
  cardStyle: CardStyleOption;
  headerAppearance: HeaderAppearanceOption;
  footerAppearance: FooterAppearanceOption;
}

export interface ThemePresetDefinition {
  id: Exclude<ThemePresetId, 'custom'>;
  name: string;
  tagline: string;
  config: ThemeConfig;
}

export type GalleryAlbum =
  | 'Food and Dishes'
  | 'Menu Highlights'
  | 'Restaurant Interior'
  | 'Bakery and Desserts'
  | 'Drinks and Beverages'
  | 'Special Events'
  | 'Business Updates';

export interface CmsGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  description: string;
  imagePath: string;
  alt: string;
  album: GalleryAlbum;
  featured: boolean;
  displayOrder: number;
  aspect: 'wide' | 'standard';
  isPreviewPlaceholder: boolean;
  /** Non-null when uploaded locally in browser draft (stored in IndexedDB) */
  localMediaId?: string | null;
  fileName?: string;
}

export interface CmsMenuCategory {
  id: string;
  label: string;
  summary: string;
  displayOrder: number;
}

export type DietaryIndicator = 'unspecified' | 'veg' | 'non-veg';

export type PricingDisplayMode = 'both' | 'regular-only' | 'special-only';

export interface PricingDisplayConfig {
  mode: PricingDisplayMode;
  showSpecialPrices: boolean;
  autoHideAfterEventEnd: boolean;
  defaultPromoStartDate: string;
  defaultPromoEndDate: string;
}

export interface OpeningAnnouncementConfig {
  enabled: boolean;
  badgeText: string;
  headline: string;
  tagline: string;
  subheadline: string;
  eventDateIso: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  address: string;
  phone: string;
  whatsapp: string;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
}

export interface CmsMenuItem {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  /** Structured numeric CAD prices */
  regularPrice: number | null;
  specialPrice: number | null;
  isSpecialActive: boolean;
  specialStartDate: string | null;
  specialEndDate: string | null;
  isCombo: boolean;
  /** Legacy formatted string price preserved for backward import compatibility */
  price?: string | null;
  imagePath: string | null;
  imageAlt: string;
  localMediaId?: string | null;
  dietary: DietaryIndicator;
  available: boolean;
  featured: boolean;
  displayOrder: number;
}

export interface CmsPdfMenu {
  id: string;
  displayName: string;
  description: string;
  filePath: string | null;
  fileName: string;
  localMediaId?: string | null;
  fileSizeBytes?: number;
  featured: boolean;
  displayOrder: number;
  updatedAt: string;
}

export interface CmsEventItem {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  description: string;
  imagePath: string | null;
  imageAlt: string;
  localMediaId?: string | null;
  linkUrl: string;
  linkLabel: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
}

export interface CmsAnnouncementItem {
  id: string;
  title: string;
  dateLabel: string;
  summary: string;
  imagePath: string | null;
  imageAlt: string;
  localMediaId?: string | null;
  linkUrl: string;
  linkLabel: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
}

export interface ExtraSocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
}

export interface CmsSiteConfig {
  schemaVersion: number;
  updatedAt: string;
  theme: ThemeConfig;
  pricingDisplay: PricingDisplayConfig;
  openingAnnouncement: OpeningAnnouncementConfig;
  homepage: {
    eyebrow: string;
    headline: string;
    description: string;
    heroImagePath: string;
    heroImageAlt: string;
    heroLocalMediaId?: string | null;
    primaryCtaLabel: string;
    primaryCtaTarget: string;
    secondaryCtaLabel: string;
    secondaryCtaTarget: string;
    showPromotionalBanner: boolean;
    promotionalBannerText: string;
    promotionalBannerLinkLabel: string;
    promotionalBannerLinkUrl: string;
    showFeaturedMenuOnHome: boolean;
    showFeaturedEventsOnHome: boolean;
    showOpeningAnnouncementBanner: boolean;
    openingAnnouncementText: string;
    aboutHeading: string;
    aboutLead: string;
    aboutParagraphs: string[];
    aboutImagePath: string;
    aboutImageAlt: string;
    aboutLocalMediaId?: string | null;
    aboutHighlights: {title: string; detail: string}[];
    footerSummary: string;
  };
  business: {
    businessName: string;
    cityRegion: string;
    logoPath: string;
    logoAlt: string;
    logoLocalMediaId?: string | null;
    streetAddress: string | null;
    mapsUrl: string | null;
    openingHours: OpeningHourRow[];
  };
  contact: {
    heading: string;
    intro: string;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    cityMapsFallbackUrl: string;
  };
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookLabel: string;
    youtubeUrl: string;
    extraLinks: ExtraSocialLink[];
  };
  websiteSettings: {
    seoTitle: string;
    seoDescription: string;
    enableVisitorThemeToggle: boolean;
    followVisitorOsTheme: boolean;
    showPdfMenuSection: boolean;
    showEventsSection: boolean;
  };
  menuCategories: CmsMenuCategory[];
  menuItems: CmsMenuItem[];
  pdfMenus: CmsPdfMenu[];
  galleryPhotos: CmsGalleryPhoto[];
  events: CmsEventItem[];
  announcements: CmsAnnouncementItem[];
}
