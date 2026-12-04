import {useEffect, useMemo, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {ResilientImage} from '../../components/SocialIcons';
import {useSiteContent} from '../../context/SiteContentContext';
import type {CmsGalleryPhoto, GalleryAlbum} from '../../types/cms';
import {
  deleteLocalMediaRecord,
  saveLocalMediaFile,
  validateImageFile,
} from '../../utils/localMediaStore';

const GALLERY_ALBUMS: GalleryAlbum[] = [
  'Food and Dishes',
  'Menu Highlights',
  'Restaurant Interior',
  'Bakery and Desserts',
  'Drinks and Beverages',
  'Special Events',
  'Business Updates',
];

interface QueuedUpload {
  tempId: string;
  file: File;
  previewUrl: string;
  title: string;
  caption: string;
  alt: string;
  album: GalleryAlbum;
  featured: boolean;
}

interface AdminGallerySectionProps {
  onPreviewSite: () => void;
}

export function AdminGallerySection({onPreviewSite}: AdminGallerySectionProps) {
  const {
    draftConfig,
    updateDraft,
    saveDraftAndPublishLocally,
    setPreviewActive,
  } = useSiteContent();

  const [queue, setQueue] = useState<QueuedUpload[]>([]);
  const [albumFilter, setAlbumFilter] = useState<string>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      for (const item of queue) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, [queue]);

  const sortedPhotos = useMemo(
    () =>
      [...draftConfig.galleryPhotos]
        .filter((p) => albumFilter === 'All' || p.album === albumFilter)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [draftConfig.galleryPhotos, albumFilter],
  );

  const handleQueueFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const errors: string[] = [];
    const nextQueued: QueuedUpload[] = [];

    Array.from(fileList).forEach((file) => {
      const err = validateImageFile(file);
      if (err) {
        errors.push(err);
        return;
      }
      const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      nextQueued.push({
        tempId: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title: baseTitle,
        caption: '',
        alt: baseTitle,
        album: 'Food and Dishes',
        featured: false,
      });
    });

    setErrorMsg(errors.length > 0 ? errors.join(' ') : null);
    if (nextQueued.length > 0) {
      setQueue((prev) => [...prev, ...nextQueued]);
    }
  };

  const handleCommitQueue = async () => {
    if (queue.length === 0) return;
    const added: CmsGalleryPhoto[] = [];
    const startOrder = draftConfig.galleryPhotos.length + 1;

    for (let i = 0; i < queue.length; i++) {
      const q = queue[i];
      const rec = await saveLocalMediaFile(q.file, 'images/gallery');
      added.push({
        id: `photo-${Date.now().toString(36)}-${i}`,
        title: q.title.trim() || q.file.name,
        caption: q.caption.trim() || 'Uploaded via Spiced Spoon Content Studio.',
        description: q.caption.trim() || 'Uploaded via Spiced Spoon Content Studio.',
        imagePath: rec.repoRelativePath,
        alt: q.alt.trim() || q.title.trim() || q.file.name,
        album: q.album,
        featured: q.featured,
        displayOrder: startOrder + i,
        aspect: 'standard',
        isPreviewPlaceholder: false,
        localMediaId: rec.id,
        fileName: rec.fileName,
      });
      URL.revokeObjectURL(q.previewUrl);
    }

    updateDraft((prev) => ({
      ...prev,
      galleryPhotos: [...prev.galleryPhotos, ...added],
    }));
    setQueue([]);
    setSavedMsg(
      `Added ${added.length} photograph(s) to browser gallery draft. Export Deployment Package (.zip) to publish permanently on GitHub Pages.`,
    );
  };

  const handleReplacePhoto = async (photoId: string, file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const existing = draftConfig.galleryPhotos.find((p) => p.id === photoId);
    if (existing?.localMediaId) {
      await deleteLocalMediaRecord(existing.localMediaId);
    }
    const rec = await saveLocalMediaFile(file, 'images/gallery');
    updateDraft((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.map((p) =>
        p.id === photoId
          ? {
              ...p,
              imagePath: rec.repoRelativePath,
              localMediaId: rec.id,
              fileName: rec.fileName,
              isPreviewPlaceholder: false,
            }
          : p,
      ),
    }));
    setSavedMsg('Photograph replaced in browser draft.');
  };

  const handleMove = (photoId: string, dir: -1 | 1) => {
    const allSorted = [...draftConfig.galleryPhotos].sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
    const idx = allSorted.findIndex((p) => p.id === photoId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= allSorted.length) return;
    [allSorted[idx], allSorted[target]] = [allSorted[target], allSorted[idx]];
    updateDraft((prev) => ({
      ...prev,
      galleryPhotos: allSorted.map((p, i) => ({...p, displayOrder: i + 1})),
    }));
  };

  const handleDelete = async (photoId: string) => {
    const existing = draftConfig.galleryPhotos.find((p) => p.id === photoId);
    if (existing?.localMediaId) {
      await deleteLocalMediaRecord(existing.localMediaId);
    }
    updateDraft((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos
        .filter((p) => p.id !== photoId)
        .map((p, i) => ({...p, displayOrder: i + 1})),
    }));
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Photo Gallery Management
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Upload JPG/JPEG/PNG/WebP photographs, organize albums, edit
            captions &amp; alt text, reorder images, and mark featured shots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setPreviewActive(true);
              onPreviewSite();
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Preview Public Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => {
              saveDraftAndPublishLocally();
              setSavedMsg('Gallery changes saved to local public preview.');
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Gallery</span>
          </button>
        </div>
      </div>

      {savedMsg && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {errorMsg}
        </div>
      )}

      {/* Multi-Image Upload & Preview Queue */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Upload Photographs
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Supports JPG, JPEG, PNG, and WebP up to 5 MB each. Images stay in
              this browser until exported in your Deployment Package (.zip) for
              GitHub Pages.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Select Multiple Photos</span>
            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => {
                handleQueueFiles(e.target.files);
                e.target.value = '';
              }}
              className="sr-only"
            />
          </label>
        </div>

        {queue.length > 0 && (
          <div className="space-y-4 pt-3 border-t border-slate-100">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Preview Queue ({queue.length} ready to add)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {queue.map((q) => (
                <div
                  key={q.tempId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex gap-3.5"
                >
                  <img
                    src={q.previewUrl}
                    alt={q.alt}
                    className="w-24 h-24 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 space-y-2 min-w-0">
                    <input
                      type="text"
                      placeholder="Photo title"
                      value={q.title}
                      onChange={(e) =>
                        setQueue((prev) =>
                          prev.map((item) =>
                            item.tempId === q.tempId
                              ? {...item, title: e.target.value}
                              : item,
                          ),
                        )
                      }
                      className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 bg-white text-xs font-semibold"
                    />
                    <input
                      type="text"
                      placeholder="Alt text (accessibility)"
                      value={q.alt}
                      onChange={(e) =>
                        setQueue((prev) =>
                          prev.map((item) =>
                            item.tempId === q.tempId
                              ? {...item, alt: e.target.value}
                              : item,
                          ),
                        )
                      }
                      className="w-full min-h-[32px] px-2.5 rounded border border-slate-300 bg-white text-xs"
                    />
                    <div className="flex items-center gap-2">
                      <select
                        value={q.album}
                        onChange={(e) =>
                          setQueue((prev) =>
                            prev.map((item) =>
                              item.tempId === q.tempId
                                ? {...item, album: e.target.value as GalleryAlbum}
                                : item,
                            ),
                          )
                        }
                        className="flex-1 min-h-[32px] px-2 rounded border border-slate-300 bg-white text-xs"
                      >
                        {GALLERY_ALBUMS.map((alb) => (
                          <option key={alb} value={alb}>
                            {alb}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          URL.revokeObjectURL(q.previewUrl);
                          setQueue((prev) =>
                            prev.filter((item) => item.tempId !== q.tempId),
                          );
                        }}
                        className="text-xs text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void handleCommitQueue()}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add {queue.length} Photo(s) to Gallery</span>
            </button>
          </div>
        )}
      </div>

      {/* Existing Gallery Items */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">
            Gallery Photos ({draftConfig.galleryPhotos.length})
          </h3>
          <select
            aria-label="Filter gallery by album"
            value={albumFilter}
            onChange={(e) => setAlbumFilter(e.target.value)}
            className="min-h-[38px] px-3 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
          >
            <option value="All">All Albums</option>
            {GALLERY_ALBUMS.map((alb) => (
              <option key={alb} value={alb}>
                {alb}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sortedPhotos.map((photo, idx) => (
            <div
              key={photo.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
            >
              <div className="flex gap-4">
                <div className="w-28 h-24 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                  <ResilientImage
                    src={photo.imagePath}
                    localMediaId={photo.localMediaId}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-2 min-w-0">
                  <input
                    type="text"
                    aria-label="Photo title"
                    value={photo.title}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        galleryPhotos: prev.galleryPhotos.map((p) =>
                          p.id === photo.id ? {...p, title: e.target.value} : p,
                        ),
                      }))
                    }
                    className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                  />
                  <select
                    aria-label="Album"
                    value={photo.album}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        galleryPhotos: prev.galleryPhotos.map((p) =>
                          p.id === photo.id
                            ? {...p, album: e.target.value as GalleryAlbum}
                            : p,
                        ),
                      }))
                    }
                    className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 bg-white text-xs text-slate-800"
                  >
                    {GALLERY_ALBUMS.map((alb) => (
                      <option key={alb} value={alb}>
                        {alb}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-slate-500 truncate">
                    {photo.localMediaId
                      ? 'Local draft upload (included in .zip export)'
                      : photo.isPreviewPlaceholder
                        ? 'Preview placeholder image'
                        : 'Deployed repository image'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  aria-label="Caption"
                  placeholder="Caption"
                  value={photo.caption}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      galleryPhotos: prev.galleryPhotos.map((p) =>
                        p.id === photo.id
                          ? {
                              ...p,
                              caption: e.target.value,
                              description: e.target.value,
                            }
                          : p,
                      ),
                    }))
                  }
                  className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 bg-white text-xs text-slate-800"
                />
                <input
                  type="text"
                  aria-label="Alternative text"
                  placeholder="Alternative text (for screen readers)"
                  value={photo.alt}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      galleryPhotos: prev.galleryPhotos.map((p) =>
                        p.id === photo.id ? {...p, alt: e.target.value} : p,
                      ),
                    }))
                  }
                  className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 bg-white text-xs text-slate-800"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={photo.featured}
                      onChange={(e) =>
                        updateDraft((prev) => ({
                          ...prev,
                          galleryPhotos: prev.galleryPhotos.map((p) =>
                            p.id === photo.id
                              ? {...p, featured: e.target.checked}
                              : p,
                          ),
                        }))
                      }
                      className="w-3.5 h-3.5 accent-[#6B1D2F]"
                    />
                    <span>Featured</span>
                  </label>

                  <label className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
                    Replace Image
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      onChange={(e) =>
                        void handleReplacePhoto(photo.id, e.target.files?.[0])
                      }
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(photo.id, -1)}
                    disabled={idx === 0}
                    aria-label="Move photo up"
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(photo.id, 1)}
                    disabled={idx === sortedPhotos.length - 1}
                    aria-label="Move photo down"
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  {confirmDeleteId === photo.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDelete(photo.id)}
                        className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1 rounded border border-slate-200 bg-white text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(photo.id)}
                      aria-label="Delete photo"
                      className="p-1.5 rounded border border-slate-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
