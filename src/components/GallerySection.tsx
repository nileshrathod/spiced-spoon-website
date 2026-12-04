import {useState} from 'react';
import {Maximize2} from 'lucide-react';
import {galleryPhotos} from '../content/galleryData';
import {LightboxModal} from './LightboxModal';
import {ResilientImage} from './SocialIcons';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasPlaceholders = galleryPhotos.some((photo) => photo.isPreviewPlaceholder);

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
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
              Showing curated editorial preview photography while official Spiced
              Spoon social media photos are being gathered.
            </p>
          )}
        </div>

        {/* Responsive Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {galleryPhotos.map((photo, index) => {
            const spanClass =
              index === 0
                ? 'sm:col-span-2 lg:col-span-4'
                : index === 1
                  ? 'sm:col-span-1 lg:col-span-2'
                  : 'sm:col-span-1 lg:col-span-2';
            const aspectClass =
              index === 0 ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[4/3]';

            return (
              <figure
                key={photo.id}
                className={`${spanClass} group relative overflow-hidden rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)]`}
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
                      alt={photo.alt}
                      loading="lazy"
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Measured Contrast Scrim Caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10 flex items-end justify-between gap-3">
                    <div className="min-w-0">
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
      </div>

      <LightboxModal
        photos={galleryPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
