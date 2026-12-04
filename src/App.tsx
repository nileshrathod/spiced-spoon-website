import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {WhatsNewSection} from './components/WhatsNewSection';
import {useTheme} from './hooks/useTheme';

export default function App() {
  const {theme, toggleTheme} = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ss-bg)] text-[var(--ss-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--ss-burgundy)] focus:text-[var(--ss-on-accent)] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <WhatsNewSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
