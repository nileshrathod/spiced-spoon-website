import {siteContent} from '../content/siteContent';
import {assetUrl} from '../utils/assets';
import {FacebookIcon, InstagramIcon} from './SocialIcons';

const footerLinks = [
  {href: '#home', label: 'Home'},
  {href: '#about', label: 'About'},
  {href: '#menu', label: 'Menu'},
  {href: '#gallery', label: 'Gallery'},
  {href: '#whats-new', label: "What's New"},
  {href: '#contact', label: 'Contact'},
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const {businessName, logoPath, logoAlt, footer, social, cityRegion, contact} =
    siteContent;

  return (
    <footer className="bg-[var(--ss-surface)] text-[var(--ss-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--ss-border)]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 hover:opacity-85 transition-opacity"
            >
              <img
                src={assetUrl(logoPath)}
                alt={logoAlt}
                width={38}
                height={38}
                className="w-9 h-9 rounded-lg object-contain"
              />
              <span className="font-display text-xl font-semibold">
                {businessName}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[var(--ss-text-muted)] max-w-sm">
              {footer.summary}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Spiced Spoon on Instagram"
                className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border border-[var(--ss-border)] text-[var(--ss-text)] hover:border-[var(--ss-burgundy)] hover:text-[var(--ss-burgundy)] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Spiced Spoon on Facebook"
                className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border border-[var(--ss-border)] text-[var(--ss-text)] hover:border-[var(--ss-burgundy)] hover:text-[var(--ss-burgundy)] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ss-text)]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[var(--ss-text-muted)]">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[var(--ss-text)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ss-text)]">
              Location &amp; Contact
            </h3>
            <ul className="space-y-2 text-sm text-[var(--ss-text-muted)]">
              <li>{contact.streetAddress ?? cityRegion}</li>
              {contact.phone && (
                <li className="tabular-nums">
                  <a
                    href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[var(--ss-text)] transition-colors"
                  >
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[var(--ss-text)] transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
              {!contact.phone && !contact.email && (
                <li>Official contact details will be added upon opening.</li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--ss-text-muted)]">
          <p className="tabular-nums">
            &copy; {currentYear} {businessName}. All rights reserved.
          </p>
          <p>{cityRegion}</p>
        </div>
      </div>
    </footer>
  );
}
