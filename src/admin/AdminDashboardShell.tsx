import {useState} from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Globe,
  Home,
  Image,
  LayoutDashboard,
  Megaphone,
  Menu,
  Palette,
  Phone,
  Save,
  Share2,
  UploadCloud,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {AdminSettingsPanel} from './sections/AdminBusinessSocialContactSection';
import {AdminEventsAnnouncementsSection} from './sections/AdminEventsAnnouncementsSection';
import {AdminGallerySection} from './sections/AdminGallerySection';
import {AdminHomepageSection} from './sections/AdminHomepageSection';
import {AdminImportExportSection} from './sections/AdminImportExportSection';
import {AdminMenuSection} from './sections/AdminMenuSection';
import {AdminOverviewSection} from './sections/AdminOverviewSection';
import {AdminPdfMenuSection} from './sections/AdminPdfMenuSection';
import {AdminThemeSection} from './sections/AdminThemeSection';

export type AdminSectionId =
  | 'dashboard'
  | 'theme'
  | 'homepage'
  | 'menu'
  | 'pdf-menu'
  | 'gallery'
  | 'events'
  | 'announcements'
  | 'business'
  | 'social'
  | 'contact'
  | 'website-settings'
  | 'import-export';

interface AdminDashboardShellProps {
  operatorName: string;
  onExitToPublic: () => void;
  onPreviewSite: () => void;
}

const sidebarItems: {
  id: AdminSectionId | 'preview';
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  {id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard},
  {id: 'theme', label: 'Theme Settings', icon: Palette},
  {id: 'homepage', label: 'Homepage Settings', icon: Home},
  {id: 'menu', label: 'Menu Management', icon: UtensilsCrossed},
  {id: 'pdf-menu', label: 'PDF Menu Management', icon: FileText},
  {id: 'gallery', label: 'Photo Gallery Management', icon: Image},
  {id: 'events', label: 'Events Management', icon: Calendar},
  {id: 'announcements', label: 'Announcements', icon: Megaphone},
  {id: 'business', label: 'Business Information', icon: Building2},
  {id: 'social', label: 'Social Media Links', icon: Share2},
  {id: 'contact', label: 'Contact Information', icon: Phone},
  {id: 'website-settings', label: 'Website Settings', icon: Globe},
  {id: 'import-export', label: 'Import and Export', icon: UploadCloud},
  {id: 'preview', label: 'Preview Website', icon: ExternalLink},
];

export function AdminDashboardShell({
  operatorName,
  onExitToPublic,
  onPreviewSite,
}: AdminDashboardShellProps) {
  const {
    draftConfig,
    hasUnpublishedDraftChanges,
    saveDraftAndPublishLocally,
    setPreviewActive,
  } = useSiteContent();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSavedToast, setQuickSavedToast] = useState(false);

  const logoSrc = useResolvedAssetUrl(
    draftConfig.business.logoPath,
    draftConfig.business.logoLocalMediaId,
  );

  const activeLabel =
    sidebarItems.find((i) => i.id === activeSection)?.label ?? 'Dashboard';

  const handleSelectNav = (id: AdminSectionId | 'preview') => {
    setMobileMenuOpen(false);
    if (id === 'preview') {
      setPreviewActive(true);
      onPreviewSite();
      return;
    }
    setActiveSection(id);
  };

  const handleQuickSave = () => {
    saveDraftAndPublishLocally();
    setQuickSavedToast(true);
    setTimeout(() => setQuickSavedToast(false), 3000);
  };

  return (
    <div className="ss-admin-root min-h-screen bg-slate-100 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white">
        <div className="h-16 px-4 border-b border-slate-200 flex items-center gap-2.5">
          {logoSrc && (
            <img
              src={logoSrc}
              alt={draftConfig.business.logoAlt}
              width={86}
              height={32}
              className="h-8 w-auto max-w-[96px] rounded object-contain shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">
              {draftConfig.business.businessName}
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              Admin · {operatorName}
            </p>
          </div>
        </div>

        <nav aria-label="Admin sections" className="flex-1 overflow-y-auto p-3 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#6B1D2F] text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-200">
          <button
            type="button"
            onClick={onExitToPublic}
            className="w-full flex items-center justify-center gap-2 min-h-[38px] px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Public Site</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200 bg-white px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="lg:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline">Admin</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <h1 className="font-semibold text-slate-900 truncate">
                {activeLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {quickSavedToast && (
              <span className="text-xs font-medium text-emerald-700 hidden sm:inline">
                Saved locally
              </span>
            )}
            <button
              type="button"
              onClick={handleQuickSave}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {hasUnpublishedDraftChanges ? 'Publish Locally' : 'Saved'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreviewActive(true);
                onPreviewSite();
              }}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Preview Site</span>
            </button>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white p-3 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[#6B1D2F] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onExitToPublic}
              className="w-full flex items-center justify-center gap-2 mt-2 min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Public Site</span>
            </button>
          </div>
        )}

        {/* Active Admin Section Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeSection === 'dashboard' && (
            <AdminOverviewSection
              onNavigate={setActiveSection}
              onPreviewSite={() => {
                setPreviewActive(true);
                onPreviewSite();
              }}
            />
          )}
          {activeSection === 'theme' && (
            <AdminThemeSection onPreviewSite={onPreviewSite} />
          )}
          {activeSection === 'homepage' && (
            <AdminHomepageSection onPreviewSite={onPreviewSite} />
          )}
          {activeSection === 'menu' && <AdminMenuSection />}
          {activeSection === 'pdf-menu' && <AdminPdfMenuSection />}
          {activeSection === 'gallery' && (
            <AdminGallerySection onPreviewSite={onPreviewSite} />
          )}
          {activeSection === 'events' && (
            <AdminEventsAnnouncementsSection
              mode="events"
              onPreviewSite={onPreviewSite}
            />
          )}
          {activeSection === 'announcements' && (
            <AdminEventsAnnouncementsSection
              mode="announcements"
              onPreviewSite={onPreviewSite}
            />
          )}
          {(activeSection === 'business' ||
            activeSection === 'social' ||
            activeSection === 'contact' ||
            activeSection === 'website-settings') && (
            <AdminSettingsPanel section={activeSection} />
          )}
          {activeSection === 'import-export' && <AdminImportExportSection />}
        </main>
      </div>
    </div>
  );
}
