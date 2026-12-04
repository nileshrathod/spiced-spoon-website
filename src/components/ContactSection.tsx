import {type FormEvent, useState} from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {normalizeDialHref, normalizeWhatsAppHref} from '../utils/pricing';
import {FacebookIcon, InstagramIcon} from './SocialIcons';

export function ContactSection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const {contact, business, social} = publicConfig;

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [launchedMailClient, setLaunchedMailClient] = useState(false);

  const resolvedMapsUrl =
    business.mapsUrl ||
    (business.streetAddress
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.streetAddress)}`
      : contact.cityMapsFallbackUrl);

  const phoneValue = contact.phone;
  const whatsappValue = contact.whatsapp || contact.phone;

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  const handleMailtoSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!contact.email) return;

    const fullSubject = subject.trim() || `Inquiry for ${business.businessName}`;
    const bodyLines = [
      senderName.trim() ? `Name: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, idx, arr) => line !== '' || idx < arr.length - 1)
      .join('\n');

    const mailtoUrl = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(bodyLines)}`;
    setLaunchedMailClient(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
            Contact &amp; Location
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
            {contact.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--ss-text-muted)]">
            {contact.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Verified Location, Call/WhatsApp & Hours Card */}
          <div className={`lg:col-span-6 ${cardClass} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--ss-surface-alt)] border border-[var(--ss-border)] flex items-center justify-center shrink-0 text-[var(--ss-burgundy)]">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--ss-text)]">
                    Location
                  </h3>
                  <p className="text-base text-[var(--ss-text-muted)]">
                    {business.streetAddress ??
                      `${business.cityRegion} (Exact address to be announced)`}
                  </p>
                  <a
                    href={resolvedMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[var(--ss-burgundy)] hover:underline"
                  >
                    <span>
                      {business.streetAddress
                        ? 'Get Directions on Google Maps'
                        : 'View Regina, SK on Google Maps'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-[var(--ss-border)]">
                <div className="w-10 h-10 rounded-lg bg-[var(--ss-surface-alt)] border border-[var(--ss-border)] flex items-center justify-center shrink-0 text-[var(--ss-burgundy)]">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[var(--ss-text)]">
                    Call / WhatsApp
                  </h3>
                  {phoneValue ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={normalizeDialHref(phoneValue)}
                        className="text-base font-semibold text-[var(--ss-burgundy)] hover:underline tabular-nums"
                      >
                        {phoneValue}
                      </a>
                      {whatsappValue && (
                        <a
                          href={normalizeWhatsAppHref(
                            whatsappValue,
                            `Hello ${business.businessName}, I have a question about your menu and Opening Day Specials.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Message on WhatsApp</span>
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-[var(--ss-text-muted)]">
                      Pending confirmation — please reach out via Instagram or Facebook.
                    </p>
                  )}
                </div>
              </div>

              {contact.email && (
                <div className="flex items-start gap-4 pt-5 border-t border-[var(--ss-border)]">
                  <div className="w-10 h-10 rounded-lg bg-[var(--ss-surface-alt)] border border-[var(--ss-border)] flex items-center justify-center shrink-0 text-[var(--ss-burgundy)]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[var(--ss-text)]">
                      Email
                    </h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-base font-medium text-[var(--ss-burgundy)] hover:underline break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 pt-5 border-t border-[var(--ss-border)]">
                <div className="w-10 h-10 rounded-lg bg-[var(--ss-surface-alt)] border border-[var(--ss-border)] flex items-center justify-center shrink-0 text-[var(--ss-burgundy)]">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-sm font-semibold text-[var(--ss-text)]">
                    Opening Hours
                  </h3>
                  {business.openingHours.length > 0 ? (
                    <dl className="space-y-1.5 text-sm">
                      {business.openingHours.map((row, idx) => (
                        <div
                          key={`${row.days}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <dt className="text-[var(--ss-text-muted)]">{row.days}</dt>
                          <dd className="font-semibold text-[var(--ss-text)] tabular-nums">
                            {row.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="text-sm text-[var(--ss-text-muted)]">
                      Opening hours will be announced ahead of our Regina launch.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct Call/WhatsApp & Social Channels OR Mailto Composer */}
          <div className={`lg:col-span-6 ${cardClass} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
            {contact.email ? (
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
                  Send an email inquiry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                  Draft your message below. Clicking &ldquo;Open Email App&rdquo; launches
                  your default email application with the recipient and message prefilled.
                </p>

                <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--ss-text)] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-bg)] text-sm text-[var(--ss-text)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[var(--ss-text)] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={`Question for ${business.businessName}`}
                      required
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-bg)] text-sm text-[var(--ss-text)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[var(--ss-text)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-bg)] text-sm text-[var(--ss-text)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="ss-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </button>

                  {launchedMailClient && (
                    <p className="text-xs leading-relaxed text-[var(--ss-text-muted)]">
                      Your default email application was requested to open with a
                      prefilled draft to {contact.email}.
                    </p>
                  )}
                </form>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full gap-8">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[var(--ss-gold)]">
                    Direct Messaging &amp; Updates
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ss-text)]">
                    Connect on WhatsApp or Social Media
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--ss-text-muted)]">
                    Reach {business.businessName} directly by phone or WhatsApp at{' '}
                    {phoneValue || 'our official social channels'}, or follow our
                    Instagram and Facebook pages for opening announcements.
                  </p>
                </div>

                <div className="space-y-3">
                  {whatsappValue && (
                    <a
                      href={normalizeWhatsAppHref(
                        whatsappValue,
                        `Hello ${business.businessName}, I would like to connect regarding your Opening Day Specials!`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ss-btn flex items-center justify-between gap-3 w-full min-h-[48px] px-5 py-3.5 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <MessageCircle className="w-5 h-5" aria-hidden="true" />
                        <span className="tabular-nums">WhatsApp {whatsappValue}</span>
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {social.instagramUrl && (
                    <a
                      href={social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ss-btn flex items-center justify-between gap-3 w-full min-h-[48px] px-5 py-3.5 border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] hover:bg-[var(--ss-border)]/45 text-[var(--ss-text)] text-sm font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <InstagramIcon className="w-5 h-5" />
                        <span>Follow Instagram ({social.instagramHandle})</span>
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {social.facebookUrl && (
                    <a
                      href={social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ss-btn flex items-center justify-between gap-3 w-full min-h-[48px] px-5 py-3.5 border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] hover:bg-[var(--ss-border)]/45 text-[var(--ss-text)] text-sm font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <FacebookIcon className="w-5 h-5" />
                        <span>Visit {social.facebookLabel}</span>
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
