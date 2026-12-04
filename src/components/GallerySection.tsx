import {useMemo, useState} from 'react';
import {Maximize2} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {LightboxModal} from './LightboxModal';
import {ResilientImage} from './SocialIcons';

export function GallerySection() {
  const {publicConfig, effectiveTheme} = useSiteContent();
  const [activeAlbum, setActiveAlbum] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const sortedPhotos = useMemo(
    () =>
      [...publicConfig.galleryPhotos].sort(
        (a, b) => a.displayOrder - b.displayOrder,
      ),
    [publicConfig.galleryPhotos],
  );

  const albums = useMemo(() => {
    const set = new Set<string>();
    for (const p of sortedPhotos) {
      if (p.album) set.add(p.album);
    }
    return ['All', ...Array.from(set)];
  }, [sortedPhotos]);

  const visiblePhotos = useMemo(
    () =>
      activeAlbum === 'All'
        ? sortedPhotos
        : sortedPhotos.filter((p) => p.album === activeAlbum),
    [sortedPhotos, activeAlbum],
  );

  const hasPlaceholders = sortedPhotos.some((photo) => photo.isPreviewPlaceholder);

  const cardClass =
    effectiveTheme.cardStyle === 'shadow'
      ? 'ss-card-shadow'
      : effectiveTheme.cardStyle === 'tinted'
        ? 'ss-card-tinted'
        : 'ss-card-bordered';

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--ss-gold)] mb-2">
              Food Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
              Flavours, table &amp; craft
            </h2>
            <p className="mt-3 text-base text-[var(--ss-text-muted)]">
              Select any photograph to open the full-resolution gallery viewer.
            </p>
          </div>

          {hasPlaceholders && (
            <p className="text-xs leading-relaxed text-[var(--ss-text-muted)] max-w-sm">
              Preview culinary photography is shown alongside any newly added gallery
              photos until official Spiced Spoon social photos are published.
            </p>
          )}
        </div>

        {/* Album Filter Tabs */}
        {albums.length > 2 && (
          <div
            role="tablist"
            aria-label="Gallery albums"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {albums.map((album) => {
              const selected = activeAlbum === album;
              return (
                <button
                  key={album}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveAlbum(album);
                    setActiveIndex(null);
                  }}
                  className={`ss-btn min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)]'
                      : 'border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text-muted)] hover:text-[var(--ss-text)]'
                  }`}
                >
                  {album}
                </button>
              );
            })}
          </div>
        )}

        {visiblePhotos.length === 0 ? (
          <div className={`${cardClass} p-8 text-center`}>
            <p className="text-base font-medium text-[var(--ss-text)]">
              No photographs available in this album yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {visiblePhotos.map((photo, index) => {
              const isHeroSlot = index === 0 && visiblePhotos.length > 2;
              const spanClass = isHeroSlot
                ? 'sm:col-span-2 lg:col-span-4'
                : 'sm:col-span-1 lg:col-span-2';
              const aspectClass = isHeroSlot
                ? 'aspect-[16/10] lg:aspect-[16/9]'
                : 'aspect-[4/3]';

              return (
                <figure
                  key={photo.id}
                  className={`${spanClass} ${cardClass} group relative overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Open ${photo.title} in lightbox`}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none"
                  >
                    <div className={`${aspectClass} w-full overflow-hidden bg-[var(--ss-surface-alt)]`}>
                      <ResilientImage
                        src={photo.imagePath}
                        localMediaId={photo.localMediaId}
                        alt={photo.alt}
                        loading="lazy"
                        fallbackTitle={photo.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-white/80 mb-0.5 truncate">
                          {photo.album}
                          {photo.featured ? ' · Featured' : ''}
                        </p>
                        <figcaption className="font-display text-lg font-semibold text-white truncate">
                          {photo.title}
                        </figcaption>
                        <p className="text-xs text-white/80 line-clamp-1">
                          {photo.caption}
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/50 text-white border border-white/20 shrink-0 transition-colors group-hover:bg-[var(--ss-burgundy)]"
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </figure>
              );
            })}
          </div>
        )}
      </div>

      <LightboxModal
        photos={visiblePhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
