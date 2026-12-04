import {Calendar, ExternalLink, MapPin} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {FacebookIcon, InstagramIcon, ResilientImage, YouTubeIcon} from './SocialIcons';

export function WhatsNewSection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const {social, events, announcements, websiteSettings} = publicConfig;

  const publishedEvents = websiteSettings.showEventsSection
    ? [...events]
        .filter((ev) => ev.published)
        .sort((a, b) => a.displayOrder - b.displayOrder)
    : [];

  const publishedAnnouncements = [...announcements]
    .filter((ann) => ann.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  return (
    <section
      id="whats-new"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)] bg-[var(--ss-surface-alt)]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
            What&apos;s New, Events &amp; Updates
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
            Follow our launch in Regina
          </h2>
          <p className="mt-3 text-base text-[var(--ss-text-muted)]">
            {publishedEvents.length > 0 || publishedAnnouncements.length > 0
              ? 'Published announcements, upcoming events, and official updates from Spiced Spoon.'
              : 'No public promotions or opening dates have been posted yet. Follow our official social profiles below to catch new dishes, opening announcements, and local updates first.'}
          </p>
        </div>

        {/* Published Events */}
        {publishedEvents.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
              Upcoming Events
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedEvents.map((ev) => (
                <article
                  key={ev.id}
                  className={`${cardClass} flex flex-col overflow-hidden`}
                >
                  {(ev.imagePath || ev.localMediaId) && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--ss-surface-alt)]">
                      <ResilientImage
                        src={ev.imagePath}
                        localMediaId={ev.localMediaId}
                        alt={ev.imageAlt || ev.title}
                        loading="lazy"
                        fallbackTitle={ev.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--ss-gold)] mb-1.5">
                        {ev.featured && <span>Featured Event</span>}
                        {ev.featured && ev.dateLabel && <span aria-hidden="true">·</span>}
                        {ev.dateLabel && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{ev.dateLabel}</span>
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                        {ev.title}
                      </h4>
                      {ev.location && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--ss-text-muted)]">
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{ev.location}</span>
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                        {ev.description}
                      </p>
                    </div>
                    {ev.linkUrl && (
                      <a
                        href={ev.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ss-burgundy)] hover:underline"
                      >
                        <span>{ev.linkLabel || 'Event details'}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Published Announcements */}
        {publishedAnnouncements.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
              Announcements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedAnnouncements.map((item) => (
                <article
                  key={item.id}
                  className={`${cardClass} flex flex-col overflow-hidden`}
                >
                  {(item.imagePath || item.localMediaId) && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--ss-surface-alt)]">
                      <ResilientImage
                        src={item.imagePath}
                        localMediaId={item.localMediaId}
                        alt={item.imageAlt || item.title}
                        loading="lazy"
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {(item.dateLabel || item.featured) && (
                        <p className="text-xs font-medium text-[var(--ss-gold)] mb-1.5">
                          {[item.featured ? 'Featured' : '', item.dateLabel]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      <h4 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                        {item.summary}
                      </p>
                    </div>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ss-burgundy)] hover:underline"
                      >
                        <span>{item.linkLabel || 'Learn more'}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Official Social Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {social.instagramUrl && (
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Spiced Spoon official Instagram profile (opens in a new tab)"
              className={`${cardClass} group flex items-start justify-between gap-5 p-6 sm:p-7 hover:border-[var(--ss-burgundy)] transition-colors duration-200`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[var(--ss-burgundy)]">
                  <InstagramIcon className="w-5 h-5" />
                  <span className="text-sm font-semibold">Instagram</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                  {social.instagramHandle || '@spicedspoon'}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ss-text-muted)]">
                  Follow kitchen preparation snapshots, upcoming dish previews, and
                  opening announcements on Instagram.
                </p>
              </div>
              <ExternalLink
                className="w-5 h-5 text-[var(--ss-text-muted)] group-hover:text-[var(--ss-burgundy)] transition-colors shrink-0 mt-1"
                aria-hidden="true"
              />
            </a>
          )}

          {social.facebookUrl && (
            <a
              href={social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Spiced Spoon official Facebook page (opens in a new tab)"
              className={`${cardClass} group flex items-start justify-between gap-5 p-6 sm:p-7 hover:border-[var(--ss-burgundy)] transition-colors duration-200`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[var(--ss-burgundy)]">
                  <FacebookIcon className="w-5 h-5" />
                  <span className="text-sm font-semibold">Facebook</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                  {social.facebookLabel || 'Spiced Spoon on Facebook'}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ss-text-muted)]">
                  Check community posts, photo albums, and verified opening hours updates
                  on our official Facebook page.
                </p>
              </div>
              <ExternalLink
                className="w-5 h-5 text-[var(--ss-text-muted)] group-hover:text-[var(--ss-burgundy)] transition-colors shrink-0 mt-1"
                aria-hidden="true"
              />
            </a>
          )}

          {social.youtubeUrl && (
            <a
              href={social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardClass} group flex items-start justify-between gap-5 p-6 sm:p-7 hover:border-[var(--ss-burgundy)] transition-colors duration-200`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[var(--ss-burgundy)]">
                  <YouTubeIcon className="w-5 h-5" />
                  <span className="text-sm font-semibold">YouTube</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                  Spiced Spoon Video Updates
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ss-text-muted)]">
                  Watch kitchen features and announcements on our official YouTube channel.
                </p>
              </div>
              <ExternalLink
                className="w-5 h-5 text-[var(--ss-text-muted)] group-hover:text-[var(--ss-burgundy)] transition-colors shrink-0 mt-1"
                aria-hidden="true"
              />
            </a>
          )}

          {social.extraLinks.map((extra) => (
            <a
              key={extra.id}
              href={extra.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardClass} group flex items-start justify-between gap-5 p-6 sm:p-7 hover:border-[var(--ss-burgundy)] transition-colors duration-200`}
            >
              <div className="space-y-2">
                <span className="text-sm font-semibold text-[var(--ss-burgundy)]">
                  {extra.platform}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                  {extra.label}
                </h3>
              </div>
              <ExternalLink
                className="w-5 h-5 text-[var(--ss-text-muted)] group-hover:text-[var(--ss-burgundy)] transition-colors shrink-0 mt-1"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
