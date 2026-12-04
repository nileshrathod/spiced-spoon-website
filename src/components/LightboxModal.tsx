import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {CmsGalleryPhoto} from '../types/cms';
import {ResilientImage} from './SocialIcons';

interface LightboxModalProps {
  photos: CmsGalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const currentPhoto = photos[activeIndex];
  const handlePrev = () =>
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const handleNext = () =>
    onChangeIndex((activeIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${currentPhoto.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#181614] text-[#F4EFE6] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold truncate text-[#F4EFE6]">
              {currentPhoto.title}
            </h3>
            <p className="text-xs text-[#B6AEA2] tabular-nums">
              {currentPhoto.album} · Photo {activeIndex + 1} of {photos.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-[#F4EFE6] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
          <ResilientImage
            src={currentPhoto.imagePath}
            localMediaId={currentPhoto.localMediaId}
            alt={currentPhoto.alt}
            loading="eager"
            fallbackTitle={currentPhoto.title}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-[#D8D1C7] leading-relaxed">
            {currentPhoto.description || currentPhoto.caption}
          </p>
          <span className="text-xs text-[#9E9589] shrink-0">
            Use arrow keys or Esc
          </span>
        </div>
      </div>
    </div>
  );
}
