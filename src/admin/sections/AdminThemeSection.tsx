import {useState} from 'react';
import {Check, Eye, RotateCcw, Save} from 'lucide-react';
import {DEFAULT_SITE_CONFIG} from '../../content/defaultSiteConfig';
import {THEME_PRESETS} from '../../content/themePresets';
import {useSiteContent} from '../../context/SiteContentContext';
import type {
  ButtonStyleOption,
  CardStyleOption,
  FooterAppearanceOption,
  HeaderAppearanceOption,
  ThemeConfig,
} from '../../types/cms';

interface AdminThemeSectionProps {
  onPreviewSite: () => void;
}

export function AdminThemeSection({onPreviewSite}: AdminThemeSectionProps) {
  const {
    draftConfig,
    updateDraft,
    applyAdminThemeLive,
    setPreviewActive,
  } = useSiteContent();

  const [themeDraft, setThemeDraft] = useState<ThemeConfig>(draftConfig.theme);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const syncToContextDraft = (next: ThemeConfig) => {
    setThemeDraft(next);
    updateDraft((prev) => ({...prev, theme: next}));
    setSavedNotice(null);
  };

  const handleSelectPreset = (presetId: (typeof THEME_PRESETS)[number]['id']) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    syncToContextDraft({...preset.config});
  };

  const handleColorChange = (field: keyof ThemeConfig, value: string) => {
    syncToContextDraft({
      ...themeDraft,
      presetId: 'custom',
      [field]: value,
    });
  };

  const handleSaveTheme = () => {
    applyAdminThemeLive(themeDraft);
    setSavedNotice(
      'Theme saved and applied to the public website in this browser. Export your config in Import & Export before pushing to GitHub Pages.',
    );
  };

  const handlePreviewTheme = () => {
    updateDraft((prev) => ({...prev, theme: themeDraft}));
    setPreviewActive(true);
    onPreviewSite();
  };

  const handleResetDefault = () => {
    const def = {...DEFAULT_SITE_CONFIG.theme};
    setThemeDraft(def);
    applyAdminThemeLive(def);
    setSavedNotice('Theme reset to Spiced Spoon default Light theme.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Theme Settings</h2>
          <p className="text-sm text-slate-600 mt-1">
            Select a restaurant theme preset or customize colors, buttons,
            cards, header, and footer across the entire public website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleResetDefault}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-medium text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset to Default</span>
          </button>
          <button
            type="button"
            onClick={handlePreviewTheme}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-medium text-slate-800 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Preview Theme</span>
          </button>
          <button
            type="button"
            onClick={handleSaveTheme}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Theme</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Visual Preset Cards */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Curated Restaurant Theme Presets
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any preset to preview its palette, typography pairing, and
            surface treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {THEME_PRESETS.map((preset) => {
            const c = preset.config;
            const isSelected = themeDraft.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#6B1D2F] ring-2 ring-[#6B1D2F]/20 bg-slate-50'
                    : 'border-slate-200 hover:border-slate-400 bg-white'
                }`}
              >
                {/* Live Mini Preview Box */}
                <div
                  className="rounded-lg p-3.5 border mb-3 space-y-2.5"
                  style={{
                    backgroundColor: c.backgroundColor,
                    borderColor: c.borderColor,
                    color: c.textColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-sm font-semibold"
                      style={{fontFamily: 'Playfair Display, Georgia, serif'}}
                    >
                      Spiced Spoon
                    </span>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5"
                      style={{
                        backgroundColor: c.primaryColor,
                        color: '#faf7f2',
                        borderRadius:
                          c.buttonStyle === 'pill'
                            ? '9999px'
                            : c.buttonStyle === 'sharp'
                              ? '3px'
                              : '6px',
                      }}
                    >
                      View Menu
                    </span>
                  </div>

                  <div
                    className="rounded p-2.5 border text-[11px]"
                    style={{
                      backgroundColor: c.surfaceColor,
                      borderColor: c.borderColor,
                    }}
                  >
                    <p className="font-semibold" style={{color: c.textColor}}>
                      Featured Dish Card
                    </p>
                    <p style={{color: c.textMutedColor}}>
                      Sample surface, typography &amp; accent
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[
                      c.primaryColor,
                      c.secondaryColor,
                      c.accentColor,
                      c.backgroundColor,
                      c.textColor,
                    ].map((hex, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{backgroundColor: hex}}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-900">
                    {preset.name}
                  </span>
                  {isSelected && (
                    <span className="text-xs font-semibold text-[#6B1D2F]">
                      Selected
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-1">{preset.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Granular Colors & Layout Styles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-base font-semibold text-slate-900">
            Color Palette Customization
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(
              [
                {key: 'primaryColor', label: 'Primary Color'},
                {key: 'secondaryColor', label: 'Secondary Color'},
                {key: 'accentColor', label: 'Accent Color'},
                {key: 'backgroundColor', label: 'Background Color'},
                {key: 'surfaceColor', label: 'Card Surface Color'},
                {key: 'textColor', label: 'Text Color'},
              ] as const
            ).map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`color-${field.key}`}
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  {field.label}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id={`color-${field.key}`}
                    type="color"
                    value={themeDraft[field.key]}
                    onChange={(e) => handleColorChange(field.key, e.target.value)}
                    className="w-10 h-10 rounded border border-slate-300 cursor-pointer p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={themeDraft[field.key]}
                    onChange={(e) => handleColorChange(field.key, e.target.value)}
                    aria-label={`${field.label} hex code`}
                    className="flex-1 min-h-[38px] px-3 rounded-lg border border-slate-300 text-xs font-mono text-slate-800"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <label
              htmlFor="theme-base-mode"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Base Polarity (Light / Dark)
            </label>
            <select
              id="theme-base-mode"
              value={themeDraft.mode}
              onChange={(e) =>
                syncToContextDraft({
                  ...themeDraft,
                  presetId: 'custom',
                  mode: e.target.value as 'light' | 'dark',
                })
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-base font-semibold text-slate-900">
            Component &amp; Chrome Styles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="theme-btn-style"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Button Style
              </label>
              <select
                id="theme-btn-style"
                value={themeDraft.buttonStyle}
                onChange={(e) =>
                  syncToContextDraft({
                    ...themeDraft,
                    buttonStyle: e.target.value as ButtonStyleOption,
                  })
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
              >
                <option value="rounded">Soft Rounded</option>
                <option value="pill">Full Pill</option>
                <option value="sharp">Crisp Editorial</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="theme-card-style"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Card Style
              </label>
              <select
                id="theme-card-style"
                value={themeDraft.cardStyle}
                onChange={(e) =>
                  syncToContextDraft({
                    ...themeDraft,
                    cardStyle: e.target.value as CardStyleOption,
                  })
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
              >
                <option value="bordered">Clean Hairline Border</option>
                <option value="shadow">Elevated Soft Shadow</option>
                <option value="tinted">Tinted Warm Surface</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="theme-header-style"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Header Appearance
              </label>
              <select
                id="theme-header-style"
                value={themeDraft.headerAppearance}
                onChange={(e) =>
                  syncToContextDraft({
                    ...themeDraft,
                    headerAppearance: e.target.value as HeaderAppearanceOption,
                  })
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
              >
                <option value="sticky-glass">Sticky Translucent Bar</option>
                <option value="solid">Solid Surface Bar</option>
                <option value="minimal">Minimal Borderless Bar</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="theme-footer-style"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Footer Appearance
              </label>
              <select
                id="theme-footer-style"
                value={themeDraft.footerAppearance}
                onChange={(e) =>
                  syncToContextDraft({
                    ...themeDraft,
                    footerAppearance: e.target.value as FooterAppearanceOption,
                  })
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
              >
                <option value="surface">Theme Surface Panel</option>
                <option value="dark-contrast">Deep Charcoal Contrast</option>
                <option value="minimal">Minimal Line Footer</option>
              </select>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 leading-relaxed">
            <strong>Visitor Toggle Interaction:</strong> Saving a theme here
            sets the public default for all visitors and clears any temporary
            local toggle override in this browser. If the public Light/Dark
            toggle is enabled in Website Settings, visitors can still switch
            their own light/dark preference without altering your button, card,
            header, or brand accent choices.
          </div>
        </div>
      </div>
    </div>
  );
}
