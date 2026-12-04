import {DEFAULT_SITE_CONFIG} from '../content/defaultSiteConfig';
import type {CmsMenuItem, CmsSiteConfig} from '../types/cms';
import {parseNumericPrice} from './pricing';

export function isValidUrlOrAnchor(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export interface ValidationResult {
  valid: boolean;
  config?: CmsSiteConfig;
  errors: string[];
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeMenuItem(rawItem: unknown, idx: number): CmsMenuItem | null {
  if (!isPlainObject(rawItem)) return null;
  const name = typeof rawItem.name === 'string' ? rawItem.name : 'Menu Item';
  const categoryId =
    typeof rawItem.categoryId === 'string' ? rawItem.categoryId : 'indian-snacks';

  const legacyPrice = typeof rawItem.price === 'string' ? rawItem.price : null;
  const regularPrice =
    rawItem.regularPrice !== undefined
      ? parseNumericPrice(rawItem.regularPrice)
      : parseNumericPrice(legacyPrice);
  const specialPrice =
    rawItem.specialPrice !== undefined
      ? parseNumericPrice(rawItem.specialPrice)
      : null;

  return {
    id: typeof rawItem.id === 'string' ? rawItem.id : `dish-${idx + 1}`,
    name,
    categoryId,
    description: typeof rawItem.description === 'string' ? rawItem.description : '',
    regularPrice,
    specialPrice,
    isSpecialActive:
      typeof rawItem.isSpecialActive === 'boolean'
        ? rawItem.isSpecialActive
        : specialPrice !== null,
    specialStartDate:
      typeof rawItem.specialStartDate === 'string' && rawItem.specialStartDate
        ? rawItem.specialStartDate
        : null,
    specialEndDate:
      typeof rawItem.specialEndDate === 'string' && rawItem.specialEndDate
        ? rawItem.specialEndDate
        : null,
    isCombo:
      typeof rawItem.isCombo === 'boolean'
        ? rawItem.isCombo
        : categoryId === 'opening-combos',
    price: legacyPrice,
    imagePath: typeof rawItem.imagePath === 'string' ? rawItem.imagePath : null,
    imageAlt: typeof rawItem.imageAlt === 'string' ? rawItem.imageAlt : name,
    localMediaId:
      typeof rawItem.localMediaId === 'string' ? rawItem.localMediaId : null,
    dietary:
      rawItem.dietary === 'veg' ||
      rawItem.dietary === 'non-veg' ||
      rawItem.dietary === 'unspecified'
        ? rawItem.dietary
        : 'unspecified',
    available: typeof rawItem.available === 'boolean' ? rawItem.available : true,
    featured: typeof rawItem.featured === 'boolean' ? rawItem.featured : false,
    displayOrder:
      typeof rawItem.displayOrder === 'number' ? rawItem.displayOrder : idx + 1,
  };
}

export function validateImportedSiteConfig(raw: unknown): ValidationResult {
  const errors: string[] = [];

  if (!isPlainObject(raw)) {
    return {
      valid: false,
      errors: ['Imported file must contain a JSON object at the root.'],
    };
  }

  if (typeof raw.schemaVersion !== 'number' || raw.schemaVersion < 1) {
    errors.push('Missing or invalid "schemaVersion" field (expected number >= 1).');
  }

  const requiredObjects: (keyof CmsSiteConfig)[] = [
    'theme',
    'homepage',
    'business',
    'contact',
    'social',
    'websiteSettings',
  ];

  for (const key of requiredObjects) {
    if (!isPlainObject(raw[key])) {
      errors.push(`Missing or invalid "${key}" configuration object.`);
    }
  }

  const requiredArrays: (keyof CmsSiteConfig)[] = [
    'menuCategories',
    'menuItems',
    'pdfMenus',
    'galleryPhotos',
    'events',
    'announcements',
  ];

  for (const key of requiredArrays) {
    if (!Array.isArray(raw[key])) {
      errors.push(`Missing or invalid "${key}" array.`);
    }
  }

  if (errors.length > 0) {
    return {valid: false, errors};
  }

  const themeRaw = raw.theme as Record<string, unknown>;
  const pricingRaw = isPlainObject(raw.pricingDisplay) ? raw.pricingDisplay : {};
  const openingRaw = isPlainObject(raw.openingAnnouncement)
    ? raw.openingAnnouncement
    : {};
  const homepageRaw = raw.homepage as Record<string, unknown>;
  const businessRaw = raw.business as Record<string, unknown>;
  const contactRaw = raw.contact as Record<string, unknown>;
  const socialRaw = raw.social as Record<string, unknown>;
  const settingsRaw = raw.websiteSettings as Record<string, unknown>;

  if (typeof businessRaw.businessName !== 'string' || !businessRaw.businessName.trim()) {
    errors.push('Business name cannot be empty.');
  }

  if (typeof socialRaw.instagramUrl === 'string' && !isValidHttpUrl(socialRaw.instagramUrl)) {
    errors.push('Invalid Instagram URL format.');
  }
  if (typeof socialRaw.facebookUrl === 'string' && !isValidHttpUrl(socialRaw.facebookUrl)) {
    errors.push('Invalid Facebook URL format.');
  }
  if (typeof contactRaw.email === 'string' && contactRaw.email && !isValidEmail(contactRaw.email)) {
    errors.push('Invalid contact email format.');
  }

  if (errors.length > 0) {
    return {valid: false, errors};
  }

  const normalizedMenuItems = (raw.menuItems as unknown[])
    .map((item, idx) => normalizeMenuItem(item, idx))
    .filter((item): item is CmsMenuItem => item !== null);

  const merged: CmsSiteConfig = {
    ...DEFAULT_SITE_CONFIG,
    schemaVersion: Math.max(2, Number(raw.schemaVersion)),
    updatedAt:
      typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
    theme: {
      ...DEFAULT_SITE_CONFIG.theme,
      ...(themeRaw as Partial<CmsSiteConfig['theme']>),
    },
    pricingDisplay: {
      ...DEFAULT_SITE_CONFIG.pricingDisplay,
      ...(pricingRaw as Partial<CmsSiteConfig['pricingDisplay']>),
    },
    openingAnnouncement: {
      ...DEFAULT_SITE_CONFIG.openingAnnouncement,
      ...(openingRaw as Partial<CmsSiteConfig['openingAnnouncement']>),
    },
    homepage: {
      ...DEFAULT_SITE_CONFIG.homepage,
      ...(homepageRaw as Partial<CmsSiteConfig['homepage']>),
    },
    business: {
      ...DEFAULT_SITE_CONFIG.business,
      ...(businessRaw as Partial<CmsSiteConfig['business']>),
    },
    contact: {
      ...DEFAULT_SITE_CONFIG.contact,
      ...(contactRaw as Partial<CmsSiteConfig['contact']>),
    },
    social: {
      ...DEFAULT_SITE_CONFIG.social,
      ...(socialRaw as Partial<CmsSiteConfig['social']>),
    },
    websiteSettings: {
      ...DEFAULT_SITE_CONFIG.websiteSettings,
      ...(settingsRaw as Partial<CmsSiteConfig['websiteSettings']>),
    },
    menuCategories: raw.menuCategories as CmsSiteConfig['menuCategories'],
    menuItems: normalizedMenuItems,
    pdfMenus: raw.pdfMenus as CmsSiteConfig['pdfMenus'],
    galleryPhotos: raw.galleryPhotos as CmsSiteConfig['galleryPhotos'],
    events: raw.events as CmsSiteConfig['events'],
    announcements: raw.announcements as CmsSiteConfig['announcements'],
  };

  return {
    valid: true,
    config: merged,
    errors: [],
  };
}
