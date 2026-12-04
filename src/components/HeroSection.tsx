import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {
  formatCadPrice,
  normalizeDialHref,
  normalizeWhatsAppHref,
  resolveItemPricing,
} from '../utils/pricing';
import {ResilientImage} from './SocialIcons';

export function HeroSection() {
  const {publicConfig, effectiveTheme, effectiveThemeMode} = useSiteContent();
  const {
    homepage,
    business,
    menuItems,
    events,
    openingAnnouncement,
    pricingDisplay,
    contact,
  } = publicConfig;
  const logoSrc = useResolvedAssetUrl(business.logoPath, business.logoLocalMediaId);
  const isWordmarkLogo =
    !business.logoLocalMediaId &&
    business.logoPath.includes('spiced-spoon-logo');

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  const mapsUrl =
    business.mapsUrl ||
    (openingAnnouncement.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(openingAnnouncement.address)}`
      : contact.cityMapsFallbackUrl);

  const featuredItems = menuItems
    .filter((item) => item.featured && item.available)
    .slice(0, 3);
  const featuredEvents = events
    .filter((ev) => ev.published && ev.featured)
    .slice(0, 2);

  return (
    <section
      id="home"
      className="py-8 sm:py-12 lg:py-16 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Optional Admin Promotional Notice */}
        {homepage.showPromotionalBanner && homepage.promotionalBannerText && (
          <div className={`${cardClass} px-5 py-3.5 flex flex-wrap items-center justify-between gap-3`}>
            <p className="text-sm font-medium text-[var(--ss-text)]">
              {homepage.promotionalBannerText}
            </p>
            {homepage.promotionalBannerLinkUrl && (
              <a
                href={homepage.promotionalBannerLinkUrl}
                className="text-sm font-semibold text-[var(--ss-burgundy)] hover:underline whitespace-nowrap shrink-0"
              >
                {homepage.promotionalBannerLinkLabel || 'View details'}
              </a>
            )}
          </div>
        )}

        {/* Prominent Opening-Day Advertisement Banner */}
        {openingAnnouncement.enabled && (
          <div className="rounded-2xl border border-[var(--ss-burgundy)]/25 bg-[var(--ss-surface)] overflow-hidden shadow-sm">
            <div className="bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)] px-5 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase">
                {openingAnnouncement.tagline || 'Deliciously Diverse'} ·{' '}
                {openingAnnouncement.badgeText || 'The Perfect Pinch of Spice'}
              </p>
              <span className="text-xs sm:text-sm font-semibold tabular-nums">
                {openingAnnouncement.eventDateLabel}
              </span>
            </div>

            <div className="p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--ss-text)] tracking-tight">
                  {openingAnnouncement.headline}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ss-text-muted)] max-w-2xl">
                  {openingAnnouncement.subheadline}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={openingAnnouncement.primaryCtaTarget || '#menu'}
                    className="ss-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{openingAnnouncement.primaryCtaLabel || 'Explore Our Menu'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ss-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] hover:bg-[var(--ss-border)]/45 text-[var(--ss-text)] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[var(--ss-chilli)]" aria-hidden="true" />
                    <span>{openingAnnouncement.secondaryCtaLabel || 'Get Directions'}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-l border-[var(--ss-border)] pt-5 lg:pt-0 lg:pl-7 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[var(--ss-burgundy)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--ss-text-muted)]">Date</p>
                    <p className="font-semibold text-[var(--ss-text)]">
                      {openingAnnouncement.eventDateLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[var(--ss-burgundy)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--ss-text-muted)]">Hours</p>
                    <p className="font-semibold text-[var(--ss-text)] tabular-nums">
                      {openingAnnouncement.eventTimeLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[var(--ss-burgundy)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--ss-text-muted)]">Location</p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--ss-text)] hover:text-[var(--ss-burgundy)] hover:underline"
                    >
                      {openingAnnouncement.address}
                    </a>
                  </div>
                </div>

                {(openingAnnouncement.phone || openingAnnouncement.whatsapp) && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[var(--ss-burgundy)] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[var(--ss-text-muted)]">
                        Call / WhatsApp
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={normalizeDialHref(openingAnnouncement.phone)}
                          className="font-semibold text-[var(--ss-burgundy)] hover:underline tabular-nums"
                        >
                          {openingAnnouncement.phone}
                        </a>
                        {openingAnnouncement.whatsapp && (
                          <a
                            href={normalizeWhatsAppHref(
                              openingAnnouncement.whatsapp,
                              'Hello Spiced Spoon, I have a question about your Opening Day Specials!',
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div>
              {logoSrc && (
                <div className="mb-5">
                  {isWordmarkLogo ? (
                    <div
                      className={`inline-flex items-center rounded-xl transition-colors ${
                        effectiveThemeMode === 'dark'
                          ? 'bg-[#faf7f2] px-3.5 py-2 shadow-sm'
                          : ''
                      }`}
                    >
                      <img
                        src={logoSrc}
                        alt={business.logoAlt}
                        width={210}
                        height={80}
                        className="h-14 sm:h-16 w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <img
                      src={logoSrc}
                      alt={business.logoAlt}
                      width={52}
                      height={52}
                      className="w-13 h-13 rounded-xl object-contain"
                    />
                  )}
                </div>
              )}

              <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
                {homepage.eyebrow}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] tracking-tight text-[var(--ss-text)]">
                {homepage.headline}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ss-text-muted)] max-w-xl">
                {homepage.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={homepage.primaryCtaTarget || '#menu'}
                className="ss-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{homepage.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={
                  homepage.secondaryCtaTarget.startsWith('http')
                    ? homepage.secondaryCtaTarget
                    : mapsUrl
                }
                target={
                  homepage.secondaryCtaTarget.startsWith('#') ? undefined : '_blank'
                }
                rel={
                  homepage.secondaryCtaTarget.startsWith('#')
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="ss-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-[var(--ss-text)] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{homepage.secondaryCtaLabel}</span>
              </a>
            </div>
          </div>

          {/* Right Culinary Visual */}
          <div className="lg:col-span-7 flex">
            <div className={`w-full overflow-hidden ${cardClass}`}>
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full">
                <ResilientImage
                  src={homepage.heroImagePath}
                  localMediaId={homepage.heroLocalMediaId}
                  alt={homepage.heroImageAlt}
                  loading="eager"
                  fallbackTitle={business.businessName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured Menu Highlights & Featured Events */}
        {((homepage.showFeaturedMenuOnHome && featuredItems.length > 0) ||
          (homepage.showFeaturedEventsOnHome && featuredEvents.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[var(--ss-border)]">
            {homepage.showFeaturedMenuOnHome &&
              featuredItems.map((item) => {
                const priced = resolveItemPricing(item, pricingDisplay);
                return (
                  <a
                    key={item.id}
                    href={item.isCombo ? '#combos' : '#menu'}
                    className={`${cardClass} p-5 hover:border-[var(--ss-burgundy)] transition-colors block`}
                  >
                    <p className="text-xs font-medium text-[var(--ss-gold)] mb-1">
                      {priced.showSpecial ? 'Opening Special' : 'Featured Item'}
                    </p>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold text-[var(--ss-text)]">
                        {item.name}
                      </h2>
                      <div className="flex items-baseline gap-2 shrink-0 tabular-nums">
                        {priced.showRegular && priced.regularPrice !== null && priced.strikeRegular && (
                          <span className="text-xs text-[var(--ss-text-muted)] line-through">
                            {formatCadPrice(priced.regularPrice)}
                          </span>
                        )}
                        {priced.showSpecial && priced.specialPrice !== null ? (
                          <span className="text-sm font-semibold text-[var(--ss-chilli)]">
                            {formatCadPrice(priced.specialPrice)}
                          </span>
                        ) : priced.showRegular && priced.regularPrice !== null ? (
                          <span className="text-sm font-semibold text-[var(--ss-burgundy)]">
                            {formatCadPrice(priced.regularPrice)}
                          </span>
                        ) : null}
                      </div>
                    </div>
                    {item.description && (
                      <p className="mt-1.5 text-sm text-[var(--ss-text-muted)] line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </a>
                );
              })}

            {homepage.showFeaturedEventsOnHome &&
              featuredEvents.map((ev) => (
                <a
                  key={ev.id}
                  href="#whats-new"
                  className={`${cardClass} p-5 hover:border-[var(--ss-burgundy)] transition-colors block`}
                >
                  <p className="text-xs font-medium text-[var(--ss-chilli)] mb-1">
                    Featured Event · {ev.dateLabel || 'Upcoming'}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[var(--ss-text)]">
                    {ev.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ss-text-muted)] line-clamp-2">
                    {ev.description}
                  </p>
                </a>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
