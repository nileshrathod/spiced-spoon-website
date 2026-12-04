import {Lock} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {assetUrl} from '../utils/assets';
import {normalizeDialHref, normalizeWhatsAppHref} from '../utils/pricing';
import {FacebookIcon, InstagramIcon, YouTubeIcon} from './SocialIcons';

interface FooterProps {
  onOpenAdmin: () => void;
}

const footerLinks = [
  {href: '#home', label: 'Home'},
  {href: '#menu', label: 'Menu'},
  {href: '#combos', label: 'Combos'},
  {href: '#gallery', label: 'Gallery'},
  {href: '#about', label: 'About'},
  {href: '#contact', label: 'Contact'},
];

export function Footer({onOpenAdmin}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const {publicConfig, effectiveTheme, effectiveThemeMode} = useSiteContent();
  const {business, homepage, social, contact} = publicConfig;
  const logoSrc = useResolvedAssetUrl(business.logoPath, business.logoLocalMediaId);
  const isWordmarkLogo =
    !business.logoLocalMediaId &&
    business.logoPath.includes('spiced-spoon-logo');

  const isDarkContrast = effectiveTheme.footerAppearance === 'dark-contrast';
  const isDarkSurface = isDarkContrast || effectiveThemeMode === 'dark';

  const footerBgClass = isDarkContrast
    ? 'bg-[#151312] text-[#F4EFE6] border-t border-white/10'
    : effectiveTheme.footerAppearance === 'minimal'
      ? 'bg-[var(--ss-bg)] text-[var(--ss-text)] border-t border-[var(--ss-border)]'
      : 'bg-[var(--ss-surface)] text-[var(--ss-text)]';

  const mutedClass = isDarkContrast ? 'text-[#B6AEA2]' : 'text-[var(--ss-text-muted)]';
  const borderClass = isDarkContrast ? 'border-white/15' : 'border-[var(--ss-border)]';

  const whatsappNum = contact.whatsapp || contact.phone;

  return (
    <footer className={footerBgClass}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b ${borderClass}`}>
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 hover:opacity-90 transition-opacity"
            >
              {logoSrc ? (
                isWordmarkLogo ? (
                  <span
                    className={`inline-flex items-center rounded-lg ${
                      isDarkSurface ? 'bg-[#faf7f2] px-2.5 py-1' : ''
                    }`}
                  >
                    <img
                      src={logoSrc}
                      alt={business.logoAlt}
                      width={145}
                      height={55}
                      className="h-10 w-auto object-contain"
                    />
                  </span>
                ) : (
                  <>
                    <img
                      src={logoSrc}
                      alt={business.logoAlt}
                      width={38}
                      height={38}
                      className="w-9 h-9 rounded-lg object-contain"
                    />
                    <span className="font-display text-xl font-semibold">
                      {business.businessName}
                    </span>
                  </>
                )
              ) : (
                <span className="font-display text-xl font-semibold">
                  {business.businessName}
                </span>
              )}
            </a>

            <p className={`text-sm leading-relaxed ${mutedClass} max-w-sm`}>
              {homepage.footerSummary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {social.instagramUrl && (
                <a
                  href={social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Spiced Spoon on Instagram"
                  className={`inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border ${borderClass} hover:border-[var(--ss-burgundy)] transition-colors`}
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
                  className={`inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border ${borderClass} hover:border-[var(--ss-burgundy)] transition-colors`}
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              )}
              {social.youtubeUrl && (
                <a
                  href={social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Spiced Spoon on YouTube"
                  className={`inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border ${borderClass} hover:border-[var(--ss-burgundy)] transition-colors`}
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className={`space-y-2 text-sm ${mutedClass}`}>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:opacity-80 transition-opacity">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold">Location &amp; Contact</h3>
            <ul className={`space-y-2 text-sm ${mutedClass}`}>
              <li>{business.streetAddress ?? business.cityRegion}</li>
              {contact.phone && (
                <li className="tabular-nums">
                  <a
                    href={normalizeDialHref(contact.phone)}
                    className="hover:underline"
                  >
                    Call: {contact.phone}
                  </a>
                </li>
              )}
              {whatsappNum && (
                <li className="tabular-nums">
                  <a
                    href={normalizeWhatsAppHref(whatsappNum)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    WhatsApp: {whatsappNum}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:underline break-all"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={`pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${mutedClass}`}>
          <p className="tabular-nums">
            &copy; {currentYear} {business.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{business.cityRegion}</span>
            <span aria-hidden="true">·</span>
            <a
              href={assetUrl('admin')}
              onClick={(e) => {
                e.preventDefault();
                onOpenAdmin();
              }}
              className="inline-flex items-center gap-1.5 font-medium hover:underline"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>Admin Login</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
