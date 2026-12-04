import {useEffect, useState} from 'react';
import {ArrowLeft, Menu, Moon, Sun, X} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {FacebookIcon, InstagramIcon} from './SocialIcons';

interface NavbarProps {
  onOpenAdmin?: () => void;
}

const navLinks = [
  {href: '#home', label: 'Home'},
  {href: '#menu', label: 'Menu'},
  {href: '#combos', label: 'Combos'},
  {href: '#gallery', label: 'Gallery'},
  {href: '#about', label: 'About'},
  {href: '#contact', label: 'Contact'},
];

export function Navbar({onOpenAdmin}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    publicConfig,
    effectiveThemeMode,
    effectiveTheme,
    toggleVisitorLightDark,
    isPreviewActive,
    setPreviewActive,
  } = useSiteContent();

  const {business, social, websiteSettings} = publicConfig;
  const logoSrc = useResolvedAssetUrl(business.logoPath, business.logoLocalMediaId);
  const isWordmarkLogo =
    !business.logoLocalMediaId &&
    business.logoPath.includes('spiced-spoon-logo');

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const headerClasses =
    effectiveTheme.headerAppearance === 'solid'
      ? 'border-b border-[var(--ss-border)] bg-[var(--ss-surface)]'
      : effectiveTheme.headerAppearance === 'minimal'
        ? 'bg-[var(--ss-bg)]/95 backdrop-blur-sm'
        : 'border-b border-[var(--ss-border)] bg-[var(--ss-bg)]/95 backdrop-blur-md';

  return (
    <>
      {isPreviewActive && (
        <div className="bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)] text-xs px-4 py-2">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium">
              Draft Preview Mode — Showing unsaved draft changes in this browser.
            </span>
            <div className="flex items-center gap-3">
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewActive(false);
                    onOpenAdmin();
                  }}
                  className="inline-flex items-center gap-1 underline font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Admin</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setPreviewActive(false)}
                className="underline opacity-90 hover:opacity-100 cursor-pointer"
              >
                Exit Preview
              </button>
            </div>
          </div>
        </div>
      )}

      <header className={`sticky top-0 z-40 transition-colors duration-200 ${headerClasses}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Official Spiced Spoon Logo */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-lg py-1 transition-opacity hover:opacity-90"
            aria-label={`${business.businessName} — Return to top`}
          >
            {logoSrc ? (
              isWordmarkLogo ? (
                <span
                  className={`inline-flex items-center rounded-lg transition-colors ${
                    effectiveThemeMode === 'dark'
                      ? 'bg-[#faf7f2] px-2.5 py-1 shadow-xs'
                      : ''
                  }`}
                >
                  <img
                    src={logoSrc}
                    alt={business.logoAlt}
                    width={140}
                    height={53}
                    className="h-9 sm:h-10 w-auto object-contain shrink-0"
                  />
                </span>
              ) : (
                <>
                  <img
                    src={logoSrc}
                    alt={business.logoAlt}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-lg object-contain shrink-0"
                  />
                  <span className="font-display text-xl font-semibold tracking-tight text-[var(--ss-text)]">
                    {business.businessName}
                  </span>
                </>
              )
            ) : (
              <span className="font-display text-xl font-semibold tracking-tight text-[var(--ss-text)]">
                {business.businessName}
              </span>
            )}
          </a>

          {/* Zone 2: Single-line Primary Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-medium text-[var(--ss-text-muted)] hover:text-[var(--ss-text)] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[var(--ss-burgundy)] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle & Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {websiteSettings.enableVisitorThemeToggle && (
              <button
                type="button"
                onClick={toggleVisitorLightDark}
                aria-label={
                  effectiveThemeMode === 'dark'
                    ? 'Switch to light theme'
                    : 'Switch to dark theme'
                }
                title={
                  effectiveThemeMode === 'dark'
                    ? 'Switch to light theme'
                    : 'Switch to dark theme'
                }
                className="ss-btn inline-flex items-center justify-center gap-2 min-h-[42px] min-w-[42px] px-3 border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {effectiveThemeMode === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[var(--ss-gold)]" aria-hidden="true" />
                    <span className="hidden sm:inline text-xs font-medium">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[var(--ss-burgundy)]" aria-hidden="true" />
                    <span className="hidden sm:inline text-xs font-medium">Dark</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="ss-btn lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)] transition-colors duration-200 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Navigation */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden border-t border-[var(--ss-border)] bg-[var(--ss-surface)] px-4 sm:px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-[var(--ss-border)] flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--ss-text-muted)]">
                {business.streetAddress ?? business.cityRegion}
              </span>
              <div className="flex items-center gap-2">
                {social.instagramUrl && (
                  <a
                    href={social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Spiced Spoon on Instagram"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[var(--ss-border)] text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
                {social.facebookUrl && (
                  <a
                    href={social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Spiced Spoon on Facebook"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[var(--ss-border)] text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)] transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
