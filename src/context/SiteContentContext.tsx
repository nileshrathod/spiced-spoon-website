import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {DEFAULT_SITE_CONFIG} from '../content/defaultSiteConfig';
import publishedOverrideRaw from '../content/publishedSiteConfig.json';
import {THEME_PRESETS} from '../content/themePresets';
import type {CmsSiteConfig, ThemeConfig} from '../types/cms';
import {validateImportedSiteConfig} from '../utils/configValidation';
import {
  clearAllLocalMediaRecords,
  listAllLocalMediaRecords,
} from '../utils/localMediaStore';
import {buildZipBlob, type ZipInputFile} from '../utils/zipBuilder';

const DRAFT_STORAGE_KEY = 'spiced-spoon-draft-v2';
const PUBLISHED_STORAGE_KEY = 'spiced-spoon-published-v2';
const VISITOR_THEME_KEY = 'spiced-spoon-theme';

function computeRepoBaseline(): CmsSiteConfig {
  const validation = validateImportedSiteConfig(publishedOverrideRaw);
  if (validation.valid && validation.config) {
    return validation.config;
  }
  return DEFAULT_SITE_CONFIG;
}

const REPO_BASELINE_CONFIG = computeRepoBaseline();

function loadStoredConfig(key: string, fallback: CmsSiteConfig): CmsSiteConfig {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const result = validateImportedSiteConfig(parsed);
    return result.valid && result.config ? result.config : fallback;
  } catch {
    return fallback;
  }
}

function getInitialVisitorMode(): 'light' | 'dark' | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(VISITOR_THEME_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // Ignore storage restriction
  }
  return null;
}

function getSystemDarkPreference(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function hexToRgb(hex: string): {r: number; g: number; b: number} | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return Number.isNaN(r) ? null : {r, g, b};
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return Number.isNaN(r) ? null : {r, g, b};
  }
  return null;
}

function shiftHexLuminance(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(rgb.r + amount);
  const g = clamp(rgb.g + amount);
  const b = clamp(rgb.b + amount);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function getReadableOnColor(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#faf7f2';
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.62 ? '#181415' : '#faf7f2';
}

export interface ResolvedThemeResult {
  theme: ThemeConfig;
  resolvedMode: 'light' | 'dark';
}

function resolveEffectiveTheme(
  adminTheme: ThemeConfig,
  visitorOverride: 'light' | 'dark' | null,
  followVisitorOsTheme: boolean,
  systemPrefersDark: boolean,
): ResolvedThemeResult {
  let desiredMode: 'light' | 'dark';

  if (visitorOverride) {
    desiredMode = visitorOverride;
  } else if (adminTheme.mode === 'system') {
    desiredMode = systemPrefersDark ? 'dark' : 'light';
  } else if (followVisitorOsTheme && systemPrefersDark) {
    desiredMode = 'dark';
  } else {
    desiredMode = adminTheme.mode;
  }

  // If admin selected explicit light or dark matching desiredMode and not system, keep tokens verbatim
  if (adminTheme.mode !== 'system' && desiredMode === adminTheme.mode) {
    return {theme: adminTheme, resolvedMode: desiredMode};
  }

  // Adapt canvas/surface/text tokens cleanly while preserving primary/accent & component styles
  const targetPreset =
    THEME_PRESETS.find((p) => p.id === (desiredMode === 'dark' ? 'dark' : 'light')) ??
    THEME_PRESETS[0];

  return {
    resolvedMode: desiredMode,
    theme: {
      ...adminTheme,
      mode: desiredMode,
      backgroundColor: targetPreset.config.backgroundColor,
      surfaceColor: targetPreset.config.surfaceColor,
      surfaceAltColor: targetPreset.config.surfaceAltColor,
      borderColor: targetPreset.config.borderColor,
      textColor: targetPreset.config.textColor,
      textMutedColor: targetPreset.config.textMutedColor,
      primaryColor:
        desiredMode === 'dark' && adminTheme.presetId === 'system'
          ? targetPreset.config.primaryColor
          : adminTheme.primaryColor,
      secondaryColor:
        desiredMode === 'dark' ? '#d4af63' : adminTheme.secondaryColor,
    },
  };
}

interface SiteContentContextValue {
  /** Currently active config rendered on the public website (includes live preview when enabled) */
  publicConfig: CmsSiteConfig;
  /** Published browser config */
  publishedConfig: CmsSiteConfig;
  /** Working draft edited inside /admin */
  draftConfig: CmsSiteConfig;
  /** Original repository baseline config */
  repoBaseline: CmsSiteConfig;
  /** True when draft differs from published */
  hasUnpublishedDraftChanges: boolean;
  /** True when browser has overrides vs original repo files */
  hasBrowserLocalOverrides: boolean;
  /** Effective polarity ('light' | 'dark') on the public website */
  effectiveThemeMode: 'light' | 'dark';
  /** Active effective theme config with concrete colors */
  effectiveTheme: ThemeConfig;
  /** Whether temporary preview mode is active */
  isPreviewActive: boolean;
  setPreviewActive: (active: boolean) => void;
  updateDraft: (updater: (prev: CmsSiteConfig) => CmsSiteConfig) => void;
  saveDraftAndPublishLocally: (overrideConfig?: CmsSiteConfig) => void;
  discardDraftChanges: () => void;
  resetAllToRepoDefaults: () => Promise<void>;
  toggleVisitorLightDark: () => void;
  clearVisitorThemeOverride: () => void;
  applyAdminThemeLive: (theme: ThemeConfig) => void;
  exportConfigJson: (source?: 'draft' | 'published') => void;
  exportDeploymentZip: (source?: 'draft' | 'published') => Promise<{
    fileCount: number;
    mediaCount: number;
  }>;
  importConfigJson: (
    rawText: string,
    target: 'draft' | 'published',
  ) => {ok: true; config: CmsSiteConfig} | {ok: false; errors: string[]};
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({children}: {children: ReactNode}) {
  const [publishedConfig, setPublishedConfig] = useState<CmsSiteConfig>(() =>
    loadStoredConfig(PUBLISHED_STORAGE_KEY, REPO_BASELINE_CONFIG),
  );
  const [draftConfig, setDraftConfig] = useState<CmsSiteConfig>(() =>
    loadStoredConfig(
      DRAFT_STORAGE_KEY,
      loadStoredConfig(PUBLISHED_STORAGE_KEY, REPO_BASELINE_CONFIG),
    ),
  );
  const [isPreviewActive, setIsPreviewActive] = useState(false);
  const [visitorOverride, setVisitorOverride] = useState<'light' | 'dark' | null>(
    getInitialVisitorMode,
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(
    getSystemDarkPreference,
  );

  // Listen to OS/System light/dark changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemPrefersDark(e.matches);
    };
    setSystemPrefersDark(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Persist draft edits automatically in browser localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftConfig));
    } catch {
      // Ignore storage limits
    }
  }, [draftConfig]);

  const publicConfig = isPreviewActive ? draftConfig : publishedConfig;

  const {theme: effectiveTheme, resolvedMode: effectiveThemeMode} = useMemo(
    () =>
      resolveEffectiveTheme(
        publicConfig.theme,
        publicConfig.websiteSettings.enableVisitorThemeToggle ? visitorOverride : null,
        publicConfig.websiteSettings.followVisitorOsTheme,
        systemPrefersDark,
      ),
    [
      publicConfig.theme,
      publicConfig.websiteSettings.enableVisitorThemeToggle,
      publicConfig.websiteSettings.followVisitorOsTheme,
      visitorOverride,
      systemPrefersDark,
    ],
  );

  // Apply active theme tokens globally to documentElement for public website
  useEffect(() => {
    const root = document.documentElement;
    if (effectiveThemeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = effectiveThemeMode;

    root.style.setProperty('--ss-bg', effectiveTheme.backgroundColor);
    root.style.setProperty('--ss-surface', effectiveTheme.surfaceColor);
    root.style.setProperty('--ss-surface-alt', effectiveTheme.surfaceAltColor);
    root.style.setProperty('--ss-border', effectiveTheme.borderColor);
    root.style.setProperty('--ss-text', effectiveTheme.textColor);
    root.style.setProperty('--ss-text-muted', effectiveTheme.textMutedColor);
    root.style.setProperty('--ss-burgundy', effectiveTheme.primaryColor);
    root.style.setProperty(
      '--ss-burgundy-hover',
      shiftHexLuminance(
        effectiveTheme.primaryColor,
        effectiveThemeMode === 'dark' ? 16 : -16,
      ),
    );
    root.style.setProperty('--ss-chilli', effectiveTheme.accentColor);
    root.style.setProperty('--ss-gold', effectiveTheme.secondaryColor);
    root.style.setProperty('--ss-gold-rule', effectiveTheme.secondaryColor);
    root.style.setProperty(
      '--ss-on-accent',
      getReadableOnColor(effectiveTheme.primaryColor),
    );

    const btnRadius =
      effectiveTheme.buttonStyle === 'pill'
        ? '9999px'
        : effectiveTheme.buttonStyle === 'sharp'
          ? '4px'
          : '0.5rem';
    root.style.setProperty('--ss-btn-radius', btnRadius);

    const cardRadius =
      effectiveTheme.buttonStyle === 'sharp' ? '0.375rem' : '1rem';
    root.style.setProperty('--ss-card-radius', cardRadius);

    if (publicConfig.websiteSettings.seoTitle) {
      document.title = publicConfig.websiteSettings.seoTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && publicConfig.websiteSettings.seoDescription) {
      metaDesc.setAttribute('content', publicConfig.websiteSettings.seoDescription);
    }
  }, [effectiveTheme, effectiveThemeMode, publicConfig.websiteSettings]);

  const updateDraft = useCallback(
    (updater: (prev: CmsSiteConfig) => CmsSiteConfig) => {
      setDraftConfig((prev) => {
        const next = updater(prev);
        return {
          ...next,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [],
  );

  const saveDraftAndPublishLocally = useCallback(
    (overrideConfig?: CmsSiteConfig) => {
      const toPublish: CmsSiteConfig = {
        ...(overrideConfig ?? draftConfig),
        updatedAt: new Date().toISOString(),
      };
      setDraftConfig(toPublish);
      setPublishedConfig(toPublish);
      setIsPreviewActive(false);
      try {
        window.localStorage.setItem(PUBLISHED_STORAGE_KEY, JSON.stringify(toPublish));
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(toPublish));
      } catch {
        // Ignore storage errors
      }
    },
    [draftConfig],
  );

  const applyAdminThemeLive = useCallback(
    (theme: ThemeConfig) => {
      const nextDraft: CmsSiteConfig = {
        ...draftConfig,
        theme,
        updatedAt: new Date().toISOString(),
      };
      setDraftConfig(nextDraft);
      setPublishedConfig(nextDraft);
      setIsPreviewActive(false);
      setVisitorOverride(null);
      try {
        window.localStorage.removeItem(VISITOR_THEME_KEY);
        window.localStorage.setItem(PUBLISHED_STORAGE_KEY, JSON.stringify(nextDraft));
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(nextDraft));
      } catch {
        // Ignore storage errors
      }
    },
    [draftConfig],
  );

  const discardDraftChanges = useCallback(() => {
    setDraftConfig(publishedConfig);
    setIsPreviewActive(false);
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(publishedConfig));
    } catch {
      // Ignore storage errors
    }
  }, [publishedConfig]);

  const resetAllToRepoDefaults = useCallback(async () => {
    await clearAllLocalMediaRecords();
    setPublishedConfig(REPO_BASELINE_CONFIG);
    setDraftConfig(REPO_BASELINE_CONFIG);
    setIsPreviewActive(false);
    setVisitorOverride(null);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      window.localStorage.removeItem(PUBLISHED_STORAGE_KEY);
      window.localStorage.removeItem(VISITOR_THEME_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleVisitorLightDark = useCallback(() => {
    setVisitorOverride((prev) => {
      const current = prev ?? effectiveThemeMode;
      const next: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(VISITOR_THEME_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, [effectiveThemeMode]);

  const clearVisitorThemeOverride = useCallback(() => {
    setVisitorOverride(null);
    try {
      window.localStorage.removeItem(VISITOR_THEME_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const exportConfigJson = useCallback(
    (source: 'draft' | 'published' = 'published') => {
      const payload = source === 'draft' ? draftConfig : publishedConfig;
      const jsonString = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonString], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `spiced-spoon-content-${source}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
    [draftConfig, publishedConfig],
  );

  const exportDeploymentZip = useCallback(
    async (source: 'draft' | 'published' = 'draft') => {
      const baseConfig = structuredClone(
        source === 'draft' ? draftConfig : publishedConfig,
      ) as CmsSiteConfig;

      const mediaRecords = await listAllLocalMediaRecords();
      const mediaMap = new Map(mediaRecords.map((rec) => [rec.id, rec]));
      const usedMediaIds = new Set<string>();

      const resolveMediaRef = (
        localMediaId: string | null | undefined,
        currentPath: string | null,
      ): string | null => {
        if (localMediaId && mediaMap.has(localMediaId)) {
          usedMediaIds.add(localMediaId);
          return mediaMap.get(localMediaId)!.repoRelativePath;
        }
        return currentPath;
      };

      if (baseConfig.homepage.heroLocalMediaId) {
        baseConfig.homepage.heroImagePath =
          resolveMediaRef(
            baseConfig.homepage.heroLocalMediaId,
            baseConfig.homepage.heroImagePath,
          ) ?? baseConfig.homepage.heroImagePath;
        baseConfig.homepage.heroLocalMediaId = null;
      }
      if (baseConfig.homepage.aboutLocalMediaId) {
        baseConfig.homepage.aboutImagePath =
          resolveMediaRef(
            baseConfig.homepage.aboutLocalMediaId,
            baseConfig.homepage.aboutImagePath,
          ) ?? baseConfig.homepage.aboutImagePath;
        baseConfig.homepage.aboutLocalMediaId = null;
      }
      if (baseConfig.business.logoLocalMediaId) {
        baseConfig.business.logoPath =
          resolveMediaRef(
            baseConfig.business.logoLocalMediaId,
            baseConfig.business.logoPath,
          ) ?? baseConfig.business.logoPath;
        baseConfig.business.logoLocalMediaId = null;
      }

      baseConfig.galleryPhotos = baseConfig.galleryPhotos.map((photo) => ({
        ...photo,
        imagePath:
          resolveMediaRef(photo.localMediaId, photo.imagePath) ?? photo.imagePath,
        localMediaId: null,
      }));

      baseConfig.menuItems = baseConfig.menuItems.map((item) => ({
        ...item,
        imagePath: resolveMediaRef(item.localMediaId, item.imagePath),
        localMediaId: null,
      }));

      baseConfig.pdfMenus = baseConfig.pdfMenus.map((pdf) => ({
        ...pdf,
        filePath: resolveMediaRef(pdf.localMediaId, pdf.filePath),
        localMediaId: null,
      }));

      baseConfig.events = baseConfig.events.map((ev) => ({
        ...ev,
        imagePath: resolveMediaRef(ev.localMediaId, ev.imagePath),
        localMediaId: null,
      }));

      baseConfig.announcements = baseConfig.announcements.map((ann) => ({
        ...ann,
        imagePath: resolveMediaRef(ann.localMediaId, ann.imagePath),
        localMediaId: null,
      }));

      const encoder = new TextEncoder();
      const zipFiles: ZipInputFile[] = [
        {
          path: 'src/content/publishedSiteConfig.json',
          data: encoder.encode(JSON.stringify(baseConfig, null, 2)),
        },
        {
          path: 'DEPLOYMENT_INSTRUCTIONS.txt',
          data: encoder.encode(
            [
              'SPICED SPOON — GITHUB PAGES DEPLOYMENT PACKAGE',
              '==============================================',
              '',
              '1. Extract this archive into the root of your Spiced Spoon repository.',
              '   - `src/content/publishedSiteConfig.json` updates your live theme, menu,',
              '     combos, Opening Day banner, business info, events, announcements, and social links.',
              '   - Any files inside `public/` (new gallery photos, logos, or PDF menus)',
              '     are automatically placed into `public/images/...` and `public/pdfs/...`.',
              '',
              '2. Commit and push to your `main` branch:',
              '   git add .',
              '   git commit -m "Update Spiced Spoon website content"',
              '   git push origin main',
              '',
              '3. GitHub Actions will rebuild and deploy the updated static site to GitHub Pages.',
              '',
              `Exported: ${new Date().toISOString()}`,
              `Included new local media files: ${usedMediaIds.size}`,
            ].join('\n'),
          ),
        },
      ];

      for (const id of usedMediaIds) {
        const rec = mediaMap.get(id);
        if (rec) {
          const buf = new Uint8Array(await rec.blob.arrayBuffer());
          zipFiles.push({
            path: `public/${rec.repoRelativePath}`,
            data: buf,
          });
        }
      }

      const zipBlob = buildZipBlob(zipFiles);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `spiced-spoon-deploy-package.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      return {
        fileCount: zipFiles.length,
        mediaCount: usedMediaIds.size,
      };
    },
    [draftConfig, publishedConfig],
  );

  const importConfigJson = useCallback(
    (
      rawText: string,
      target: 'draft' | 'published',
    ): {ok: true; config: CmsSiteConfig} | {ok: false; errors: string[]} => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch (err) {
        return {
          ok: false,
          errors: [
            `Invalid JSON syntax: ${err instanceof Error ? err.message : 'Unable to parse file.'}`,
          ],
        };
      }

      const result = validateImportedSiteConfig(parsed);
      if (!result.valid || !result.config) {
        return {ok: false, errors: result.errors};
      }

      const nextConfig: CmsSiteConfig = {
        ...result.config,
        updatedAt: new Date().toISOString(),
      };

      setDraftConfig(nextConfig);
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(nextConfig));
      } catch {
        // Ignore
      }

      if (target === 'published') {
        setPublishedConfig(nextConfig);
        setVisitorOverride(null);
        try {
          window.localStorage.removeItem(VISITOR_THEME_KEY);
          window.localStorage.setItem(PUBLISHED_STORAGE_KEY, JSON.stringify(nextConfig));
        } catch {
          // Ignore
        }
      }

      return {ok: true, config: nextConfig};
    },
    [],
  );

  const hasUnpublishedDraftChanges = useMemo(
    () => JSON.stringify(draftConfig) !== JSON.stringify(publishedConfig),
    [draftConfig, publishedConfig],
  );

  const hasBrowserLocalOverrides = useMemo(
    () => JSON.stringify(publishedConfig) !== JSON.stringify(REPO_BASELINE_CONFIG),
    [publishedConfig],
  );

  return (
    <SiteContentContext.Provider
      value={{
        publicConfig,
        publishedConfig,
        draftConfig,
        repoBaseline: REPO_BASELINE_CONFIG,
        hasUnpublishedDraftChanges,
        hasBrowserLocalOverrides,
        effectiveThemeMode,
        effectiveTheme,
        isPreviewActive,
        setPreviewActive: setIsPreviewActive,
        updateDraft,
        saveDraftAndPublishLocally,
        discardDraftChanges,
        resetAllToRepoDefaults,
        toggleVisitorLightDark,
        clearVisitorThemeOverride,
        applyAdminThemeLive,
        exportConfigJson,
        exportDeploymentZip,
        importConfigJson,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
