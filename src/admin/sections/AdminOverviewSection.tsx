import {
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Image,
  Megaphone,
  Palette,
  UtensilsCrossed,
} from 'lucide-react';
import {useSiteContent} from '../../context/SiteContentContext';
import type {AdminSectionId} from '../AdminDashboardShell';

interface AdminOverviewSectionProps {
  onNavigate: (section: AdminSectionId) => void;
  onPreviewSite: () => void;
}

export function AdminOverviewSection({
  onNavigate,
  onPreviewSite,
}: AdminOverviewSectionProps) {
  const {
    draftConfig,
    hasUnpublishedDraftChanges,
    hasBrowserLocalOverrides,
    exportDeploymentZip,
  } = useSiteContent();

  const stats = [
    {
      label: 'Menu Categories',
      value: draftConfig.menuCategories.length,
      section: 'menu' as AdminSectionId,
      icon: UtensilsCrossed,
    },
    {
      label: 'Menu Items',
      value: draftConfig.menuItems.length,
      section: 'menu' as AdminSectionId,
      icon: UtensilsCrossed,
    },
    {
      label: 'PDF Menus',
      value: draftConfig.pdfMenus.length,
      section: 'pdf-menu' as AdminSectionId,
      icon: FileText,
    },
    {
      label: 'Gallery Photos',
      value: draftConfig.galleryPhotos.length,
      section: 'gallery' as AdminSectionId,
      icon: Image,
    },
    {
      label: 'Events',
      value: draftConfig.events.length,
      section: 'events' as AdminSectionId,
      icon: Calendar,
    },
    {
      label: 'Announcements',
      value: draftConfig.announcements.length,
      section: 'announcements' as AdminSectionId,
      icon: Megaphone,
    },
  ];

  const localUploadCount =
    draftConfig.galleryPhotos.filter((p) => p.localMediaId).length +
    draftConfig.menuItems.filter((m) => m.localMediaId).length +
    draftConfig.pdfMenus.filter((p) => p.localMediaId).length +
    draftConfig.events.filter((e) => e.localMediaId).length +
    draftConfig.announcements.filter((a) => a.localMediaId).length +
    (draftConfig.homepage.heroLocalMediaId ? 1 : 0) +
    (draftConfig.homepage.aboutLocalMediaId ? 1 : 0) +
    (draftConfig.business.logoLocalMediaId ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Spiced Spoon Content Studio
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Manage themes, homepage copy, dishes, printable PDF menus, gallery
            photographs, events, and contact information. Export your deployment
            package whenever you are ready to publish changes to GitHub Pages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPreviewSite}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Preview Website</span>
          </button>
          <button
            type="button"
            onClick={() => {
              void exportDeploymentZip('draft');
            }}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export GitHub Package (.zip)</span>
          </button>
        </div>
      </div>

      {/* Content Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.section)}
              className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">{stat.label}</span>
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold text-slate-900 tabular-nums">
                {stat.value}
              </p>
            </button>
          );
        })}
      </div>

      {/* Publishing & Theme Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              Active Theme &amp; Layout
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('theme')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2F] hover:underline cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Customize Theme</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm pt-2 border-t border-slate-100">
            <div>
              <dt className="text-xs text-slate-500">Preset</dt>
              <dd className="font-semibold text-slate-900 capitalize">
                {draftConfig.theme.presetId.replace('-', ' ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Mode</dt>
              <dd className="font-semibold text-slate-900 capitalize">
                {draftConfig.theme.mode}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Button Style</dt>
              <dd className="font-medium text-slate-800 capitalize">
                {draftConfig.theme.buttonStyle}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Card Style</dt>
              <dd className="font-medium text-slate-800 capitalize">
                {draftConfig.theme.cardStyle}
              </dd>
            </div>
          </dl>

          <div className="flex items-center gap-2 pt-2">
            {[
              {label: 'Primary', hex: draftConfig.theme.primaryColor},
              {label: 'Secondary', hex: draftConfig.theme.secondaryColor},
              {label: 'Accent', hex: draftConfig.theme.accentColor},
              {label: 'Background', hex: draftConfig.theme.backgroundColor},
              {label: 'Text', hex: draftConfig.theme.textColor},
            ].map((swatch) => (
              <div key={swatch.label} className="flex items-center gap-1.5 text-xs text-slate-600">
                <span
                  className="w-4 h-4 rounded border border-slate-300 inline-block"
                  style={{backgroundColor: swatch.hex}}
                />
                <span>{swatch.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">
            Static Workflow Status
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li className="flex items-center justify-between gap-4 py-1.5 border-b border-slate-100">
              <span>Draft vs. Local Published</span>
              <span className="font-medium text-slate-900">
                {hasUnpublishedDraftChanges ? 'Unpublished draft edits' : 'Synced'}
              </span>
            </li>
            <li className="flex items-center justify-between gap-4 py-1.5 border-b border-slate-100">
              <span>Browser Overrides vs. Repo Baseline</span>
              <span className="font-medium text-slate-900">
                {hasBrowserLocalOverrides ? 'Modified locally' : 'Matches repository'}
              </span>
            </li>
            <li className="flex items-center justify-between gap-4 py-1.5">
              <span>Locally Uploaded Files Pending Repo Push</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {localUploadCount}
              </span>
            </li>
          </ul>
          <p className="text-xs text-slate-500 pt-1">
            Locally uploaded photos and PDFs are stored in this browser until
            you export the GitHub Deployment Package (.zip) and push it to your
            repository.
          </p>
        </div>
      </div>
    </div>
  );
}
