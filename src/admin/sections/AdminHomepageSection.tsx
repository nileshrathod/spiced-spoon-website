import {useState} from 'react';
import {Check, Eye, Save, Upload} from 'lucide-react';
import {useSiteContent} from '../../context/SiteContentContext';
import {useResolvedAssetUrl} from '../../hooks/useLocalMediaUrl';
import {saveLocalMediaFile, validateImageFile} from '../../utils/localMediaStore';

interface AdminHomepageSectionProps {
  onPreviewSite: () => void;
}

export function AdminHomepageSection({onPreviewSite}: AdminHomepageSectionProps) {
  const {
    draftConfig,
    updateDraft,
    saveDraftAndPublishLocally,
    setPreviewActive,
  } = useSiteContent();

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const hp = draftConfig.homepage;
  const heroPreviewUrl = useResolvedAssetUrl(hp.heroImagePath, hp.heroLocalMediaId);
  const aboutPreviewUrl = useResolvedAssetUrl(hp.aboutImagePath, hp.aboutLocalMediaId);

  const updateHp = (patch: Partial<typeof hp>) => {
    setSavedMsg(null);
    updateDraft((prev) => ({
      ...prev,
      homepage: {...prev.homepage, ...patch},
    }));
  };

  const handleImageUpload = async (
    target: 'hero' | 'about',
    file: File | undefined,
  ) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setUploadError(err);
      return;
    }
    setUploadError(null);
    const saved = await saveLocalMediaFile(file, 'images/food');
    if (target === 'hero') {
      updateHp({
        heroImagePath: saved.repoRelativePath,
        heroLocalMediaId: saved.id,
      });
    } else {
      updateHp({
        aboutImagePath: saved.repoRelativePath,
        aboutLocalMediaId: saved.id,
      });
    }
  };

  const handleSave = () => {
    saveDraftAndPublishLocally();
    setSavedMsg('Homepage settings saved to local public preview.');
  };

  const handlePreview = () => {
    setPreviewActive(true);
    onPreviewSite();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Homepage Settings</h2>
          <p className="text-sm text-slate-600 mt-1">
            Edit hero headlines, call-to-action buttons, featured sections,
            promotional banners, About section, and footer text.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePreview}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Preview Changes</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Homepage</span>
          </button>
        </div>
      </div>

      {savedMsg && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {uploadError && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {uploadError}
        </div>
      )}

      {/* Hero Settings */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <h3 className="text-base font-semibold text-slate-900">Hero Section</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="hp-headline" className="block text-xs font-medium text-slate-700 mb-1">
              Main Heading
            </label>
            <input
              id="hp-headline"
              type="text"
              value={hp.headline}
              onChange={(e) => updateHp({headline: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="hp-eyebrow" className="block text-xs font-medium text-slate-700 mb-1">
              Subtitle / Eyebrow
            </label>
            <input
              id="hp-eyebrow"
              type="text"
              value={hp.eyebrow}
              onChange={(e) => updateHp({eyebrow: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="hp-description" className="block text-xs font-medium text-slate-700 mb-1">
              Hero Introduction
            </label>
            <textarea
              id="hp-description"
              rows={3}
              value={hp.description}
              onChange={(e) => updateHp({description: e.target.value})}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="hp-cta1-label" className="block text-xs font-medium text-slate-700 mb-1">
              Primary CTA Text
            </label>
            <input
              id="hp-cta1-label"
              type="text"
              value={hp.primaryCtaLabel}
              onChange={(e) => updateHp({primaryCtaLabel: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="hp-cta1-target" className="block text-xs font-medium text-slate-700 mb-1">
              Primary CTA Destination
            </label>
            <select
              id="hp-cta1-target"
              value={hp.primaryCtaTarget}
              onChange={(e) => updateHp({primaryCtaTarget: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            >
              <option value="#menu">Menu Section (#menu)</option>
              <option value="#gallery">Gallery Section (#gallery)</option>
              <option value="#whats-new">Events &amp; Updates (#whats-new)</option>
              <option value="#contact">Contact Section (#contact)</option>
            </select>
          </div>

          <div>
            <label htmlFor="hp-cta2-label" className="block text-xs font-medium text-slate-700 mb-1">
              Secondary CTA Text
            </label>
            <input
              id="hp-cta2-label"
              type="text"
              value={hp.secondaryCtaLabel}
              onChange={(e) => updateHp({secondaryCtaLabel: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="hp-cta2-target" className="block text-xs font-medium text-slate-700 mb-1">
              Secondary CTA Destination
            </label>
            <select
              id="hp-cta2-target"
              value={hp.secondaryCtaTarget}
              onChange={(e) => updateHp({secondaryCtaTarget: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            >
              <option value="#gallery">Gallery Section (#gallery)</option>
              <option value="#menu">Menu Section (#menu)</option>
              <option value="#contact">Contact Section (#contact)</option>
              <option value="#about">About Section (#about)</option>
            </select>
          </div>
        </div>

        {/* Hero Image Picker / Upload */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4">
            {heroPreviewUrl && (
              <img
                src={heroPreviewUrl}
                alt={hp.heroImageAlt}
                className="w-full aspect-[16/10] object-cover rounded-lg border border-slate-200"
              />
            )}
          </div>
          <div className="md:col-span-8 space-y-3">
            <div>
              <label htmlFor="hp-hero-alt" className="block text-xs font-medium text-slate-700 mb-1">
                Hero Image Alt Text
              </label>
              <input
                id="hp-hero-alt"
                type="text"
                value={hp.heroImageAlt}
                onChange={(e) => updateHp({heroImageAlt: e.target.value})}
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer">
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload New Hero Image</span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={(e) => void handleImageUpload('hero', e.target.files?.[0])}
                  className="sr-only"
                />
              </label>
              <select
                aria-label="Choose hero image from gallery"
                value={hp.heroLocalMediaId ? '' : hp.heroImagePath}
                onChange={(e) =>
                  updateHp({
                    heroImagePath: e.target.value,
                    heroLocalMediaId: null,
                  })
                }
                className="min-h-[38px] px-3 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
              >
                <option value="" disabled>
                  Or pick from gallery...
                </option>
                {draftConfig.galleryPhotos.map((p) => (
                  <option key={p.id} value={p.imagePath}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Opening Day Specials Banner & Featured Toggles */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">
            Opening Day Specials Announcement Banner
          </h3>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={draftConfig.openingAnnouncement.enabled}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    enabled: e.target.checked,
                  },
                }))
              }
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Banner Enabled</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="oa-headline" className="block text-xs font-medium text-slate-700 mb-1">
              Banner Headline
            </label>
            <input
              id="oa-headline"
              type="text"
              value={draftConfig.openingAnnouncement.headline}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    headline: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="oa-badge" className="block text-xs font-medium text-slate-700 mb-1">
              Tagline / Top Bar Text
            </label>
            <input
              id="oa-badge"
              type="text"
              value={draftConfig.openingAnnouncement.badgeText}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    badgeText: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="oa-subheadline" className="block text-xs font-medium text-slate-700 mb-1">
              Announcement Copy
            </label>
            <textarea
              id="oa-subheadline"
              rows={2}
              value={draftConfig.openingAnnouncement.subheadline}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    subheadline: e.target.value,
                  },
                }))
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="oa-date" className="block text-xs font-medium text-slate-700 mb-1">
              Event Date Label
            </label>
            <input
              id="oa-date"
              type="text"
              value={draftConfig.openingAnnouncement.eventDateLabel}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    eventDateLabel: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="oa-time" className="block text-xs font-medium text-slate-700 mb-1">
              Event Hours
            </label>
            <input
              id="oa-time"
              type="text"
              value={draftConfig.openingAnnouncement.eventTimeLabel}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    eventTimeLabel: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="oa-address" className="block text-xs font-medium text-slate-700 mb-1">
              Event Address
            </label>
            <input
              id="oa-address"
              type="text"
              value={draftConfig.openingAnnouncement.address}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    address: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="oa-phone" className="block text-xs font-medium text-slate-700 mb-1">
              Call / WhatsApp Number
            </label>
            <input
              id="oa-phone"
              type="text"
              value={draftConfig.openingAnnouncement.phone}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  openingAnnouncement: {
                    ...prev.openingAnnouncement,
                    phone: e.target.value,
                    whatsapp: e.target.value,
                  },
                }))
              }
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
          <label className="flex items-center gap-2.5 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={hp.showFeaturedMenuOnHome}
              onChange={(e) => updateHp({showFeaturedMenuOnHome: e.target.checked})}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Show Featured Menu Items on Homepage</span>
          </label>

          <label className="flex items-center gap-2.5 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={hp.showFeaturedEventsOnHome}
              onChange={(e) => updateHp({showFeaturedEventsOnHome: e.target.checked})}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Show Featured Events on Homepage</span>
          </label>
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={hp.showPromotionalBanner}
              onChange={(e) => updateHp({showPromotionalBanner: e.target.checked})}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Show Secondary Promotional Strip above Banner</span>
          </label>

          {hp.showPromotionalBanner && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Promotional banner message..."
                value={hp.promotionalBannerText}
                onChange={(e) => updateHp({promotionalBannerText: e.target.value})}
                className="md:col-span-2 min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <input
                type="text"
                placeholder="Link label (e.g. Learn more)"
                value={hp.promotionalBannerLinkLabel}
                onChange={(e) => updateHp({promotionalBannerLinkLabel: e.target.value})}
                className="min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          )}
        </div>
      </div>

      {/* About & Footer Content */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <h3 className="text-base font-semibold text-slate-900">
          About Section &amp; Footer Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="hp-about-heading" className="block text-xs font-medium text-slate-700 mb-1">
              About Heading
            </label>
            <input
              id="hp-about-heading"
              type="text"
              value={hp.aboutHeading}
              onChange={(e) => updateHp({aboutHeading: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="hp-about-lead" className="block text-xs font-medium text-slate-700 mb-1">
              About Lead Sentence
            </label>
            <input
              id="hp-about-lead"
              type="text"
              value={hp.aboutLead}
              onChange={(e) => updateHp({aboutLead: e.target.value})}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="hp-about-paras" className="block text-xs font-medium text-slate-700 mb-1">
              About Paragraphs (separate paragraphs with a blank line)
            </label>
            <textarea
              id="hp-about-paras"
              rows={4}
              value={hp.aboutParagraphs.join('\n\n')}
              onChange={(e) =>
                updateHp({
                  aboutParagraphs: e.target.value
                    .split(/\n{2,}/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center gap-4 pt-2">
            {aboutPreviewUrl && (
              <img
                src={aboutPreviewUrl}
                alt={hp.aboutImageAlt}
                className="w-32 h-24 object-cover rounded-lg border border-slate-200"
              />
            )}
            <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Replace About Photo</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={(e) => void handleImageUpload('about', e.target.files?.[0])}
                className="sr-only"
              />
            </label>
          </div>

          <div className="md:col-span-2 pt-2 border-t border-slate-100">
            <label htmlFor="hp-footer-summary" className="block text-xs font-medium text-slate-700 mb-1">
              Footer Brand Summary
            </label>
            <textarea
              id="hp-footer-summary"
              rows={2}
              value={hp.footerSummary}
              onChange={(e) => updateHp({footerSummary: e.target.value})}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
