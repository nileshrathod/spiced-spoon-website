import {ExternalLink} from 'lucide-react';
import {announcements} from '../content/announcements';
import {siteContent} from '../content/siteContent';
import {FacebookIcon, InstagramIcon, ResilientImage} from './SocialIcons';

export function WhatsNewSection() {
  const {social} = siteContent;

  return (
    <section
      id="whats-new"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)] bg-[var(--ss-surface-alt)]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
            What&apos;s New &amp; Updates
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
            Follow our launch in Regina
          </h2>
          <p className="mt-3 text-base text-[var(--ss-text-muted)]">
            {announcements.length > 0
              ? 'Verified news, seasonal specials, and opening announcements from Spiced Spoon.'
              : 'No public promotions or opening dates have been posted yet. Follow our official social profiles below to catch new dishes, opening announcements, and local updates first.'}
          </p>
        </div>

        {/* Verified Announcements (renders automatically when populated) */}
        {announcements.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {announcements.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)]"
              >
                {item.imagePath && (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--ss-surface-alt)]">
                    <ResilientImage
                      src={item.imagePath}
                      alt={item.imageAlt || item.title}
                      loading="lazy"
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {item.dateLabel && (
                      <p className="text-xs font-medium text-[var(--ss-gold)] mb-1.5">
                        {item.dateLabel}
                      </p>
                    )}
                    <h3 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                      {item.title}
                    </h3>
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
        )}

        {/* Official Social Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href={social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Spiced Spoon official Instagram profile (opens in a new tab)"
            className="group flex items-start justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-[var(--ss-burgundy)] transition-colors duration-200"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-[var(--ss-burgundy)]">
                <InstagramIcon className="w-5 h-5" />
                <span className="text-sm font-semibold">Instagram</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                {social.instagramHandle}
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

          <a
            href={social.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Spiced Spoon official Facebook page (opens in a new tab)"
            className="group flex items-start justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-[var(--ss-burgundy)] transition-colors duration-200"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-[var(--ss-burgundy)]">
                <FacebookIcon className="w-5 h-5" />
                <span className="text-sm font-semibold">Facebook</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                {social.facebookLabel}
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
        </div>
      </div>
    </section>
  );
}
