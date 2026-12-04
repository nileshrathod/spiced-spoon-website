import {useMemo} from 'react';
import {MessageCircle, Phone, Sparkles} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {
  formatCadPrice,
  normalizeDialHref,
  normalizeWhatsAppHref,
  resolveItemPricing,
} from '../utils/pricing';
import {ResilientImage} from './SocialIcons';

export function CombosSection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const {menuItems, pricingDisplay, openingAnnouncement, contact} = publicConfig;

  const comboItems = useMemo(
    () =>
      [...menuItems]
        .filter((item) => item.isCombo || item.categoryId === 'opening-combos')
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [menuItems],
  );

  if (comboItems.length === 0) {
    return null;
  }

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  const phoneNumber = openingAnnouncement.phone || contact.phone;
  const whatsappNumber = openingAnnouncement.whatsapp || contact.whatsapp || phoneNumber;

  return (
    <section
      id="combos"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)] bg-[var(--ss-bg)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ss-chilli)] mb-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Opening Combo Deals</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
              Snack &amp; chilled drink pairings
            </h2>
            <p className="mt-3 text-base text-[var(--ss-text-muted)]">
              Pair freshly prepared Vada Pav or spiced Kathi Rolls with our 12 oz
              Cold Cocoa or Mango Lassi for extra Opening Day savings in CAD.
            </p>
          </div>

          {phoneNumber && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={normalizeDialHref(phoneNumber)}
                className="ss-btn inline-flex items-center gap-2 min-h-[42px] px-4 py-2 border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-sm font-semibold text-[var(--ss-text)] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[var(--ss-burgundy)]" aria-hidden="true" />
                <span className="tabular-nums">Call {phoneNumber}</span>
              </a>
              {whatsappNumber && (
                <a
                  href={normalizeWhatsAppHref(
                    whatsappNumber,
                    'Hi Spiced Spoon, I would like to ask about your Opening Combo Deals!',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn inline-flex items-center gap-2 min-h-[42px] px-4 py-2 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comboItems.map((combo) => {
            const priced = resolveItemPricing(combo, pricingDisplay);

            return (
              <article
                key={combo.id}
                className={`${cardClass} overflow-hidden flex flex-col sm:flex-row transition-transform duration-200 hover:-translate-y-0.5 ${
                  !combo.available ? 'opacity-70' : ''
                }`}
              >
                {(combo.imagePath || combo.localMediaId) && (
                  <div className="sm:w-48 lg:w-56 shrink-0 aspect-[4/3] sm:aspect-auto bg-[#fcf8ef] border-b sm:border-b-0 sm:border-r border-[var(--ss-border)] flex items-center justify-center overflow-hidden">
                    <ResilientImage
                      src={combo.imagePath}
                      localMediaId={combo.localMediaId}
                      alt={combo.imageAlt || combo.name}
                      loading="lazy"
                      fallbackTitle={combo.name}
                      className={`w-full h-full ${
                        combo.imagePath?.endsWith('.png') && !combo.localMediaId
                          ? 'object-contain'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-[var(--ss-gold)]">
                        Opening Combo Deal
                      </span>
                      {priced.savingsAmount !== null && priced.savingsAmount > 0 && (
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          Save {formatCadPrice(priced.savingsAmount)}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                      {combo.name}
                    </h3>
                    {combo.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                        {combo.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[var(--ss-border)] flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
                    {priced.showSpecial && priced.specialPrice !== null ? (
                      <>
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-lg font-bold text-[var(--ss-chilli)]">
                            {formatCadPrice(priced.specialPrice)}
                          </span>
                          {priced.showRegular &&
                            priced.regularPrice !== null &&
                            priced.strikeRegular && (
                              <span className="text-xs text-[var(--ss-text-muted)] line-through">
                                Regular {formatCadPrice(priced.regularPrice)}
                              </span>
                            )}
                        </div>
                        <span className="text-xs font-semibold text-[var(--ss-burgundy)]">
                          Opening Special
                        </span>
                      </>
                    ) : priced.showRegular && priced.regularPrice !== null ? (
                      <div className="flex items-baseline justify-between w-full">
                        <span className="text-xs text-[var(--ss-text-muted)]">
                          Regular Price
                        </span>
                        <span className="text-base font-bold text-[var(--ss-text)]">
                          {formatCadPrice(priced.regularPrice)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
