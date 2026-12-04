import {useMemo, useState} from 'react';
import {ExternalLink, Search} from 'lucide-react';
import {
  menuCategories,
  menuItems,
  type MenuCategoryId,
} from '../content/menuData';
import {siteContent} from '../content/siteContent';
import {FacebookIcon, InstagramIcon, ResilientImage} from './SocialIcons';

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.description?.toLowerCase().includes(query) ?? false);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta = useMemo(
    () => menuCategories.find((cat) => cat.id === selectedCategory) ?? menuCategories[0],
    [selectedCategory],
  );

  const previewCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? menuCategories.filter((cat) => cat.id !== 'all')
        : menuCategories.filter((cat) => cat.id === selectedCategory),
    [selectedCategory],
  );

  return (
    <section
      id="menu"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)] bg-[var(--ss-surface-alt)]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
              Our Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
              Crafted dishes &amp; seasonal selections
            </h2>
            <p className="mt-3 text-base text-[var(--ss-text-muted)]">
              {menuItems.length > 0
                ? 'Explore verified dishes, descriptions, and current pricing below.'
                : 'Our official dishes, descriptions, and prices will be published here as soon as Spiced Spoon releases its opening menu.'}
            </p>
          </div>

          {menuItems.length > 0 && (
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
                  placeholder="Search dishes..."
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface)] text-sm text-[var(--ss-text)] placeholder:text-[var(--ss-text-muted)]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {menuCategories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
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

        {/* Published Menu Grid OR Honest Upcoming Menu Board */}
        {menuItems.length > 0 ? (
          filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const categoryLabel =
                  menuCategories.find((c) => c.id === item.category)?.label ??
                  item.category;

                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {item.imagePath && (
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--ss-surface-alt)]">
                        <ResilientImage
                          src={item.imagePath}
                          alt={item.imageAlt || item.name}
                          loading="lazy"
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-[var(--ss-gold)] mb-1">
                          {categoryLabel}
                        </p>
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl font-semibold text-[var(--ss-text)]">
                            {item.name}
                          </h3>
                          {item.price && (
                            <span className="text-sm font-semibold text-[var(--ss-burgundy)] tabular-nums shrink-0">
                              {item.price}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-8 text-center">
              <p className="text-base font-medium text-[var(--ss-text)]">
                No dishes match your current filter in {activeCategoryMeta.label}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] text-sm font-medium text-[var(--ss-text)] hover:opacity-90 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-[var(--ss-chilli)]">
                  Menu Status · Pending Official Publication
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ss-text)]">
                  Opening menu coming soon
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ss-text-muted)]">
                  Because Spiced Spoon is newly opening in Regina, verified dish names,
                  descriptions, and prices have not yet been published publicly. Once
                  announced on our official channels, every item will appear right here.
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={siteContent.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Menu Updates on Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                  </a>
                  <a
                    href={siteContent.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] hover:bg-[var(--ss-border)]/40 text-[var(--ss-text)] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    <span>View Facebook Page</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {previewCategories.map((category, index) => (
                  <div
                    key={category.id}
                    className="p-5 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--ss-text-muted)] mb-1.5">
                        <span className="tabular-nums">0{index + 1}</span>
                        <span>To be announced</span>
                      </div>
                      <h4 className="font-display text-lg font-semibold text-[var(--ss-text)]">
                        {category.label}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ss-text-muted)]">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
