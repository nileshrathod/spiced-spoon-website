import {useState} from 'react';
import {Check, Plus, RotateCcw, Save, Trash2, Upload} from 'lucide-react';
import {useSiteContent} from '../../context/SiteContentContext';
import {useResolvedAssetUrl} from '../../hooks/useLocalMediaUrl';
import {isValidEmail, isValidHttpUrl} from '../../utils/configValidation';
import {saveLocalMediaFile, validateImageFile} from '../../utils/localMediaStore';

interface AdminSettingsPanelProps {
  section: 'business' | 'social' | 'contact' | 'website-settings';
}

export function AdminSettingsPanel({section}: AdminSettingsPanelProps) {
  const {
    draftConfig,
    updateDraft,
    saveDraftAndPublishLocally,
    resetAllToRepoDefaults,
  } = useSiteContent();

  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [newHoursDays, setNewHoursDays] = useState('');
  const [newHoursTime, setNewHoursTime] = useState('');
  const [extraPlatform, setExtraPlatform] = useState('');
  const [extraLabel, setExtraLabel] = useState('');
  const [extraUrl, setExtraUrl] = useState('');

  const logoSrc = useResolvedAssetUrl(
    draftConfig.business.logoPath,
    draftConfig.business.logoLocalMediaId,
  );

  const handleSave = () => {
    // Validate URLs & emails before saving
    const urls = [
      {name: 'Google Maps URL', val: draftConfig.business.mapsUrl ?? ''},
      {name: 'Instagram URL', val: draftConfig.social.instagramUrl},
      {name: 'Facebook URL', val: draftConfig.social.facebookUrl},
      {name: 'YouTube URL', val: draftConfig.social.youtubeUrl},
      {name: 'Fallback Maps URL', val: draftConfig.contact.cityMapsFallbackUrl},
    ];
    for (const u of urls) {
      if (u.val && !isValidHttpUrl(u.val)) {
        setErrorMsg(`Invalid URL format for ${u.name}. Please include https://`);
        return;
      }
    }
    if (draftConfig.contact.email && !isValidEmail(draftConfig.contact.email)) {
      setErrorMsg('Please enter a valid email address or leave the email field empty.');
      return;
    }

    setErrorMsg(null);
    saveDraftAndPublishLocally();
    setSavedMsg('Settings saved to local public preview.');
  };

  const handleLogoUpload = async (file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const saved = await saveLocalMediaFile(file, 'images/branding');
    updateDraft((prev) => ({
      ...prev,
      business: {
        ...prev.business,
        logoPath: saved.repoRelativePath,
        logoLocalMediaId: saved.id,
      },
    }));
    setSavedMsg('Logo uploaded to draft. Click Save Settings to preview on site.');
  };

  const handleAddHours = () => {
    if (!newHoursDays.trim() || !newHoursTime.trim()) return;
    updateDraft((prev) => ({
      ...prev,
      business: {
        ...prev.business,
        openingHours: [
          ...prev.business.openingHours,
          {days: newHoursDays.trim(), hours: newHoursTime.trim()},
        ],
      },
    }));
    setNewHoursDays('');
    setNewHoursTime('');
  };

  const handleAddExtraSocial = () => {
    if (!extraPlatform.trim() || !extraUrl.trim()) return;
    if (!isValidHttpUrl(extraUrl)) {
      setErrorMsg('Please enter a valid https:// URL for the social link.');
      return;
    }
    setErrorMsg(null);
    updateDraft((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        extraLinks: [
          ...prev.social.extraLinks,
          {
            id: `soc-${Date.now().toString(36)}`,
            platform: extraPlatform.trim(),
            label: extraLabel.trim() || extraPlatform.trim(),
            url: extraUrl.trim(),
          },
        ],
      },
    }));
    setExtraPlatform('');
    setExtraLabel('');
    setExtraUrl('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {section === 'business' && 'Business Information'}
            {section === 'social' && 'Social Media Links'}
            {section === 'contact' && 'Contact Information'}
            {section === 'website-settings' && 'Website Settings'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {section === 'business' &&
              'Manage business name, logo, verified street address, opening hours, and Google Maps link.'}
            {section === 'social' &&
              'Manage verified Instagram, Facebook, YouTube, and additional social channels.'}
            {section === 'contact' &&
              'Update public phone number, email address, and Contact section copy.'}
            {section === 'website-settings' &&
              'Configure SEO metadata, visitor theme toggle behaviour, section visibility, and repository reset.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>Save Settings</span>
        </button>
      </div>

      {savedMsg && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {errorMsg}
        </div>
      )}

      {section === 'business' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="biz-name" className="block text-xs font-medium text-slate-700 mb-1">
                Business Name
              </label>
              <input
                id="biz-name"
                type="text"
                value={draftConfig.business.businessName}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    business: {...prev.business, businessName: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="biz-region" className="block text-xs font-medium text-slate-700 mb-1">
                City / Region
              </label>
              <input
                id="biz-region"
                type="text"
                value={draftConfig.business.cityRegion}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    business: {...prev.business, cityRegion: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="biz-address" className="block text-xs font-medium text-slate-700 mb-1">
                Verified Street Address (leave empty until confirmed)
              </label>
              <input
                id="biz-address"
                type="text"
                placeholder="e.g., 1234 Albert Street, Regina, SK"
                value={draftConfig.business.streetAddress ?? ''}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    business: {
                      ...prev.business,
                      streetAddress: e.target.value.trim() ? e.target.value : null,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="biz-maps" className="block text-xs font-medium text-slate-700 mb-1">
                Google Maps Link (optional override)
              </label>
              <input
                id="biz-maps"
                type="url"
                placeholder="https://maps.google.com/..."
                value={draftConfig.business.mapsUrl ?? ''}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    business: {
                      ...prev.business,
                      mapsUrl: e.target.value.trim() ? e.target.value : null,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          </div>

          {/* Logo Upload */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
            {logoSrc && (
              <img
                src={logoSrc}
                alt={draftConfig.business.logoAlt}
                className="w-16 h-16 rounded-xl border border-slate-200 object-contain p-1 bg-slate-50"
              />
            )}
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-slate-900">Brand Logo</p>
              <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Upload Replacement Logo</span>
                <input
                  type="file"
                  accept=".svg,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => void handleLogoUpload(e.target.files?.[0])}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Opening Hours
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                placeholder="Days (e.g., Mon - Fri)"
                value={newHoursDays}
                onChange={(e) => setNewHoursDays(e.target.value)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Hours (e.g., 11:00 AM - 9:00 PM)"
                value={newHoursTime}
                onChange={(e) => setNewHoursTime(e.target.value)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="button"
                onClick={handleAddHours}
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Hours Row</span>
              </button>
            </div>

            {draftConfig.business.openingHours.length > 0 && (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {draftConfig.business.openingHours.map((row, idx) => (
                  <div
                    key={`${row.days}-${idx}`}
                    className="p-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="font-medium text-slate-800">{row.days}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-600 tabular-nums">{row.hours}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            business: {
                              ...prev.business,
                              openingHours: prev.business.openingHours.filter(
                                (_, i) => i !== idx,
                              ),
                            },
                          }))
                        }
                        aria-label="Remove hours row"
                        className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {section === 'social' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="soc-ig-url" className="block text-xs font-medium text-slate-700 mb-1">
                Instagram URL
              </label>
              <input
                id="soc-ig-url"
                type="url"
                value={draftConfig.social.instagramUrl}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    social: {...prev.social, instagramUrl: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="soc-ig-handle" className="block text-xs font-medium text-slate-700 mb-1">
                Instagram Display Handle
              </label>
              <input
                id="soc-ig-handle"
                type="text"
                value={draftConfig.social.instagramHandle}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    social: {...prev.social, instagramHandle: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="soc-fb-url" className="block text-xs font-medium text-slate-700 mb-1">
                Facebook URL
              </label>
              <input
                id="soc-fb-url"
                type="url"
                value={draftConfig.social.facebookUrl}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    social: {...prev.social, facebookUrl: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="soc-fb-label" className="block text-xs font-medium text-slate-700 mb-1">
                Facebook Label
              </label>
              <input
                id="soc-fb-label"
                type="text"
                value={draftConfig.social.facebookLabel}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    social: {...prev.social, facebookLabel: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="soc-yt-url" className="block text-xs font-medium text-slate-700 mb-1">
                YouTube URL (optional)
              </label>
              <input
                id="soc-yt-url"
                type="url"
                placeholder="https://www.youtube.com/@..."
                value={draftConfig.social.youtubeUrl}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    social: {...prev.social, youtubeUrl: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          </div>

          {/* Extra Social Links */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Additional Social Media Links
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
              <input
                type="text"
                placeholder="Platform (e.g. TikTok)"
                value={extraPlatform}
                onChange={(e) => setExtraPlatform(e.target.value)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Display label"
                value={extraLabel}
                onChange={(e) => setExtraLabel(e.target.value)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="url"
                placeholder="https://..."
                value={extraUrl}
                onChange={(e) => setExtraUrl(e.target.value)}
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="button"
                onClick={handleAddExtraSocial}
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Link</span>
              </button>
            </div>

            {draftConfig.social.extraLinks.length > 0 && (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {draftConfig.social.extraLinks.map((link) => (
                  <div
                    key={link.id}
                    className="p-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-900">
                        {link.platform}:
                      </span>{' '}
                      <span className="text-slate-600">{link.label}</span>
                      <p className="text-xs text-slate-500 truncate">{link.url}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({
                          ...prev,
                          social: {
                            ...prev.social,
                            extraLinks: prev.social.extraLinks.filter(
                              (l) => l.id !== link.id,
                            ),
                          },
                        }))
                      }
                      aria-label={`Remove ${link.platform}`}
                      className="text-red-600 hover:bg-red-50 p-1.5 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {section === 'contact' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cnt-phone" className="block text-xs font-medium text-slate-700 mb-1">
                Telephone Number (enables click-to-call)
              </label>
              <input
                id="cnt-phone"
                type="tel"
                placeholder="e.g., 306-351-2130"
                value={draftConfig.contact.phone ?? ''}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {
                      ...prev.contact,
                      phone: e.target.value.trim() ? e.target.value : null,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="cnt-whatsapp" className="block text-xs font-medium text-slate-700 mb-1">
                WhatsApp Number (enables direct WhatsApp chat)
              </label>
              <input
                id="cnt-whatsapp"
                type="tel"
                placeholder="e.g., 306-351-2130"
                value={draftConfig.contact.whatsapp ?? ''}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {
                      ...prev.contact,
                      whatsapp: e.target.value.trim() ? e.target.value : null,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="cnt-email" className="block text-xs font-medium text-slate-700 mb-1">
                Verified Business Email (optional — enables mailto inquiry form)
              </label>
              <input
                id="cnt-email"
                type="email"
                placeholder="e.g., hello@spicedspoon.ca"
                value={draftConfig.contact.email ?? ''}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {
                      ...prev.contact,
                      email: e.target.value.trim() ? e.target.value : null,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="cnt-heading" className="block text-xs font-medium text-slate-700 mb-1">
                Contact Section Heading
              </label>
              <input
                id="cnt-heading"
                type="text"
                value={draftConfig.contact.heading}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {...prev.contact, heading: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="cnt-maps-fb" className="block text-xs font-medium text-slate-700 mb-1">
                City Fallback Maps URL
              </label>
              <input
                id="cnt-maps-fb"
                type="url"
                value={draftConfig.contact.cityMapsFallbackUrl}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {...prev.contact, cityMapsFallbackUrl: e.target.value},
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="cnt-intro" className="block text-xs font-medium text-slate-700 mb-1">
                Contact Section Intro
              </label>
              <textarea
                id="cnt-intro"
                rows={2}
                value={draftConfig.contact.intro}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: {...prev.contact, intro: e.target.value},
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          </div>
        </div>
      )}

      {section === 'website-settings' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">
              SEO &amp; Section Preferences
            </h3>

            <div>
              <label htmlFor="seo-title" className="block text-xs font-medium text-slate-700 mb-1">
                Browser Page Title
              </label>
              <input
                id="seo-title"
                type="text"
                value={draftConfig.websiteSettings.seoTitle}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    websiteSettings: {
                      ...prev.websiteSettings,
                      seoTitle: e.target.value,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="seo-desc" className="block text-xs font-medium text-slate-700 mb-1">
                Meta Description
              </label>
              <textarea
                id="seo-desc"
                rows={2}
                value={draftConfig.websiteSettings.seoDescription}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    websiteSettings: {
                      ...prev.websiteSettings,
                      seoDescription: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div className="space-y-2.5 pt-2">
              <label className="flex items-center gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draftConfig.websiteSettings.enableVisitorThemeToggle}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      websiteSettings: {
                        ...prev.websiteSettings,
                        enableVisitorThemeToggle: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#6B1D2F]"
                />
                <span>Show Light/Dark toggle button in public header</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draftConfig.websiteSettings.followVisitorOsTheme}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      websiteSettings: {
                        ...prev.websiteSettings,
                        followVisitorOsTheme: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#6B1D2F]"
                />
                <span>
                  Allow visitor&apos;s operating system theme to override admin
                  default on first visit
                </span>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draftConfig.websiteSettings.showPdfMenuSection}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      websiteSettings: {
                        ...prev.websiteSettings,
                        showPdfMenuSection: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#6B1D2F]"
                />
                <span>Show PDF Menu download bar inside Menu section</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draftConfig.websiteSettings.showEventsSection}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      websiteSettings: {
                        ...prev.websiteSettings,
                        showEventsSection: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#6B1D2F]"
                />
                <span>Show Events section inside What&apos;s New</span>
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-red-200 bg-white p-6 space-y-3">
            <h3 className="text-base font-semibold text-red-900">
              Reset Browser Drafts &amp; Local Overrides
            </h3>
            <p className="text-sm text-slate-600">
              Clears all browser-local draft changes, uploaded draft images/PDFs,
              and local published overrides, restoring the repository baseline.
            </p>
            {confirmReset ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    void resetAllToRepoDefaults();
                    setConfirmReset(false);
                    setSavedMsg('All local drafts cleared and reset to repository defaults.');
                  }}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
                >
                  Confirm Full Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset to Repository Defaults</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
