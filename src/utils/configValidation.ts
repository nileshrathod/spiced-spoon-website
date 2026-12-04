import {DEFAULT_SITE_CONFIG} from '../content/defaultSiteConfig';
import type {CmsSiteConfig} from '../types/cms';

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

  // Merge conservatively with DEFAULT_SITE_CONFIG so optional newly added fields remain intact
  const themeRaw = raw.theme as Record<string, unknown>;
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

  const merged: CmsSiteConfig = {
    ...DEFAULT_SITE_CONFIG,
    schemaVersion: Number(raw.schemaVersion),
    updatedAt:
      typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
    theme: {
      ...DEFAULT_SITE_CONFIG.theme,
      ...(themeRaw as Partial<CmsSiteConfig['theme']>),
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
    menuItems: raw.menuItems as CmsSiteConfig['menuItems'],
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
