import {ArrowRight} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {ResilientImage} from './SocialIcons';

export function HeroSection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const {homepage, business, menuItems, events} = publicConfig;
  const logoSrc = useResolvedAssetUrl(business.logoPath, business.logoLocalMediaId);

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  const featuredItems = menuItems.filter((item) => item.featured && item.available).slice(0, 3);
  const featuredEvents = events.filter((ev) => ev.published && ev.featured).slice(0, 2);

  return (
    <section
      id="home"
      className="py-10 sm:py-16 lg:py-20 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Optional Promotional / Opening Announcement Strip */}
        {(homepage.showPromotionalBanner && homepage.promotionalBannerText) ||
        (homepage.showOpeningAnnouncementBanner && homepage.openingAnnouncementText) ? (
          <div className={`${cardClass} px-5 py-3.5 flex flex-wrap items-center justify-between gap-3`}>
            <p className="text-sm font-medium text-[var(--ss-text)]">
              {homepage.showPromotionalBanner && homepage.promotionalBannerText
                ? homepage.promotionalBannerText
                : homepage.openingAnnouncementText}
            </p>
            {homepage.showPromotionalBanner && homepage.promotionalBannerLinkUrl && (
              <a
                href={homepage.promotionalBannerLinkUrl}
                className="text-sm font-semibold text-[var(--ss-burgundy)] hover:underline whitespace-nowrap shrink-0"
              >
                {homepage.promotionalBannerLinkLabel || 'View details'}
              </a>
            )}
          </div>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div>
              <div className="flex items-center gap-3 mb-6">
                {logoSrc && (
                  <img
                    src={logoSrc}
                    alt={business.logoAlt}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-xl object-contain shrink-0"
                  />
                )}
                <p className="text-sm font-medium text-[var(--ss-gold)]">
                  {homepage.eyebrow}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[var(--ss-text)]">
                {homepage.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ss-text-muted)] max-w-xl">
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
                href={homepage.secondaryCtaTarget || '#gallery'}
                className="ss-btn inline-flex items-center justify-center min-h-[44px] px-6 py-3 border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-[var(--ss-text)] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {homepage.secondaryCtaLabel}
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

        {/* Optional Featured Menu & Featured Events Highlights on Homepage */}
        {((homepage.showFeaturedMenuOnHome && featuredItems.length > 0) ||
          (homepage.showFeaturedEventsOnHome && featuredEvents.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[var(--ss-border)]">
            {homepage.showFeaturedMenuOnHome &&
              featuredItems.map((item) => (
                <a
                  key={item.id}
                  href="#menu"
                  className={`${cardClass} p-5 hover:border-[var(--ss-burgundy)] transition-colors block`}
                >
                  <p className="text-xs font-medium text-[var(--ss-gold)] mb-1">
                    Featured Dish
                  </p>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-[var(--ss-text)]">
                      {item.name}
                    </h2>
                    {item.price && (
                      <span className="text-sm font-semibold text-[var(--ss-burgundy)] tabular-nums">
                        {item.price}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="mt-1.5 text-sm text-[var(--ss-text-muted)] line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </a>
              ))}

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
