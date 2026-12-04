import {lazy, Suspense, useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CombosSection} from './components/CombosSection';
import {ContactSection} from './components/ContactSection';
import {ErrorBoundary} from './components/ErrorBoundary';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {WhatsNewSection} from './components/WhatsNewSection';
import {SiteContentProvider, useSiteContent} from './context/SiteContentContext';

const AdminApp = lazy(() =>
  import('./admin/AdminApp').then((mod) => ({default: mod.AdminApp})),
);

function checkIsAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const cleanHash = window.location.hash.toLowerCase();
  return cleanPath === '/admin' || cleanPath.endsWith('/admin') || cleanHash === '#/admin';
}

function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function AppRouter() {
  const [isAdmin, setIsAdmin] = useState<boolean>(checkIsAdminRoute);
  const {setPreviewActive} = useSiteContent();

  useEffect(() => {
    const syncRoute = () => setIsAdmin(checkIsAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigateToAdmin = useCallback(() => {
    const base = getBasePath();
    window.history.pushState({}, '', `${base}admin`);
    setPreviewActive(false);
    setIsAdmin(true);
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [setPreviewActive]);

  const navigateToPublic = useCallback(
    (preservePreview: boolean) => {
      const base = getBasePath();
      window.history.pushState({}, '', base);
      if (!preservePreview) {
        setPreviewActive(false);
      }
      setIsAdmin(false);
      window.scrollTo({top: 0, behavior: 'auto'});
    },
    [setPreviewActive],
  );

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-slate-100 text-slate-700 flex items-center justify-center p-6 text-sm font-medium">
            Loading Spiced Spoon Admin Studio...
          </div>
        }
      >
        <AdminApp
          onExitToPublic={() => navigateToPublic(false)}
          onPreviewSite={() => navigateToPublic(true)}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ss-bg)] text-[var(--ss-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--ss-burgundy)] focus:text-[var(--ss-on-accent)] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onOpenAdmin={navigateToAdmin} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <MenuSection />
        <CombosSection />
        <GallerySection />
        <AboutSection />
        <WhatsNewSection />
        <ContactSection />
      </main>

      <Footer onOpenAdmin={navigateToAdmin} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteContentProvider>
        <AppRouter />
      </SiteContentProvider>
    </ErrorBoundary>
  );
}
