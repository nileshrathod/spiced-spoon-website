import {useMemo, useState} from 'react';
import {Download, ExternalLink, FileText, Search} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import {formatCadPrice, resolveItemPricing} from '../utils/pricing';
import {PdfMenuViewerModal} from './PdfMenuViewerModal';
import {FacebookIcon, InstagramIcon, ResilientImage} from './SocialIcons';

export function MenuSection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const {
    menuCategories,
    menuItems,
    pdfMenus,
    social,
    websiteSettings,
    pricingDisplay,
  } = publicConfig;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePdfId, setActivePdfId] = useState<string | null>(null);

  // Separate non-combo menu categories & individual dishes from Opening Combo Deals (#combos)
  const individualCategories = useMemo(
    () =>
      [...menuCategories]
        .filter((cat) => cat.id !== 'opening-combos')
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [menuCategories],
  );

  const individualItems = useMemo(
    () =>
      [...menuItems]
        .filter((item) => !item.isCombo && item.categoryId !== 'opening-combos')
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [menuItems],
  );

  const comboCount = useMemo(
    () =>
      menuItems.filter((item) => item.isCombo || item.categoryId === 'opening-combos')
        .length,
    [menuItems],
  );

  const sortedPdfs = useMemo(
    () =>
      [...pdfMenus].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.displayOrder - b.displayOrder;
      }),
    [pdfMenus],
  );

  const primaryPdf = sortedPdfs[0] ?? null;
  const primaryPdfUrl = useResolvedAssetUrl(
    primaryPdf?.filePath ?? null,
    primaryPdf?.localMediaId ?? null,
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return individualItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [individualItems, selectedCategory, searchQuery]);

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  return (
    <section
      id="menu"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)] bg-[var(--ss-surface-alt)]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
              Our Menu · CAD Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
              Indian snacks &amp; house beverages
            </h2>
            <p className="mt-3 text-base text-[var(--ss-text-muted)]">
              Freshly prepared snacks, brewed Indian chai, hot malt drinks, and
              chilled beverages with transparent CAD regular and Opening Day
              special pricing.
            </p>
          </div>

          {individualItems.length > 0 && (
            <div className="w-full md:w-72">
              <label htmlFor="menu-search" className="sr-only">
                Filter menu dishes
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[var(--ss-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search snacks & drinks..."
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface)] text-sm text-[var(--ss-text)] placeholder:text-[var(--ss-text-muted)]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Optional PDF Menu Callout Bar */}
        {websiteSettings.showPdfMenuSection && primaryPdf && primaryPdfUrl && (
          <div className={`${cardClass} p-4 sm:p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--ss-surface-alt)] border border-[var(--ss-border)] flex items-center justify-center shrink-0 text-[var(--ss-burgundy)]">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--ss-text)]">
                  {primaryPdf.displayName}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ss-text-muted)]">
                  {primaryPdf.description || 'View or download our formatted menu PDF.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setActivePdfId(primaryPdf.id)}
                className="ss-btn inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View PDF Menu</span>
              </button>
              <a
                href={primaryPdfUrl}
                download={primaryPdf.fileName || 'spiced-spoon-menu.pdf'}
                className="ss-btn inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-[var(--ss-text)] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Menu PDF</span>
              </a>
            </div>
          </div>
        )}

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`ss-btn min-h-[40px] px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)]'
                  : 'border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text-muted)] hover:text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)]'
              }`}
            >
              All Items
            </button>

            {individualCategories.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`ss-btn min-h-[40px] px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)]'
                      : 'border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text-muted)] hover:text-[var(--ss-text)] hover:bg-[var(--ss-surface-alt)]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {comboCount > 0 && (
            <a
              href="#combos"
              className="text-sm font-semibold text-[var(--ss-burgundy)] hover:underline whitespace-nowrap"
            >
              View Opening Combo Deals ({comboCount}) &darr;
            </a>
          )}
        </div>

        {/* Product Grid */}
        {individualItems.length > 0 ? (
          filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const categoryLabel =
                  individualCategories.find((c) => c.id === item.categoryId)?.label ??
                  item.categoryId;

                const priced = resolveItemPricing(item, pricingDisplay);

                const metaParts: string[] = [categoryLabel];
                if (item.dietary === 'veg') metaParts.push('Vegetarian');
                if (item.dietary === 'non-veg') metaParts.push('Non-Vegetarian');
                if (!item.available) metaParts.push('Currently unavailable');

                return (
                  <article
                    key={item.id}
                    className={`${cardClass} flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
                      !item.available ? 'opacity-70' : ''
                    }`}
                  >
                    {(item.imagePath || item.localMediaId) && (
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#fcf8ef] border-b border-[var(--ss-border)] flex items-center justify-center">
                        <ResilientImage
                          src={item.imagePath}
                          localMediaId={item.localMediaId}
                          alt={item.imageAlt || item.name}
                          loading="lazy"
                          fallbackTitle={item.name}
                          className={`w-full h-full ${
                            item.imagePath?.endsWith('.png') && !item.localMediaId
                              ? 'object-contain'
                              : 'object-cover'
                          }`}
                        />
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[var(--ss-gold)] mb-1">
                          {metaParts.join(' · ')}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* CAD Pricing Footer */}
                      {(priced.showRegular || priced.showSpecial) && (
                        <div className="pt-3.5 border-t border-[var(--ss-border)] flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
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
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={`${cardClass} p-8 text-center`}>
              <p className="text-base font-medium text-[var(--ss-text)]">
                No menu items match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="ss-btn mt-4 inline-flex items-center justify-center min-h-[40px] px-4 py-2 border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] text-sm font-medium text-[var(--ss-text)] hover:opacity-90 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )
        ) : (
          <div className={`${cardClass} p-6 sm:p-8 text-center space-y-3`}>
            <h3 className="font-display text-2xl font-semibold text-[var(--ss-text)]">
              Menu updates arriving soon
            </h3>
            <p className="text-sm text-[var(--ss-text-muted)] max-w-xl mx-auto">
              Follow Spiced Spoon on Instagram and Facebook for live menu
              announcements.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              {social.instagramUrl && (
                <a
                  href={social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)] text-sm font-medium"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {social.facebookUrl && (
                <a
                  href={social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-[var(--ss-border)] text-sm font-medium"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <PdfMenuViewerModal
        menus={sortedPdfs}
        activeMenuId={activePdfId}
        onSelectMenu={setActivePdfId}
        onClose={() => setActivePdfId(null)}
      />
    </section>
  );
}
