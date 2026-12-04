import {useMemo, useState} from 'react';
import {Check, Eye, Plus, Save, Trash2, Upload} from 'lucide-react';
import {ResilientImage} from '../../components/SocialIcons';
import {useSiteContent} from '../../context/SiteContentContext';
import type {CmsAnnouncementItem, CmsEventItem} from '../../types/cms';
import {saveLocalMediaFile, validateImageFile} from '../../utils/localMediaStore';

interface AdminEventsAnnouncementsSectionProps {
  mode: 'events' | 'announcements';
  onPreviewSite: () => void;
}

export function AdminEventsAnnouncementsSection({
  mode,
  onPreviewSite,
}: AdminEventsAnnouncementsSectionProps) {
  const {
    draftConfig,
    updateDraft,
    saveDraftAndPublishLocally,
    setPreviewActive,
  } = useSiteContent();

  const isEvents = mode === 'events';
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [location, setLocation] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkLabel, setLinkLabel] = useState('');
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [localMediaId, setLocalMediaId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const items = useMemo(
    () =>
      isEvents
        ? [...draftConfig.events].sort((a, b) => a.displayOrder - b.displayOrder)
        : [...draftConfig.announcements].sort(
            (a, b) => a.displayOrder - b.displayOrder,
          ),
    [isEvents, draftConfig.events, draftConfig.announcements],
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDateLabel('');
    setLocation('');
    setBodyText('');
    setLinkUrl('');
    setLinkLabel('');
    setFeatured(false);
    setPublished(true);
    setImagePath(null);
    setLocalMediaId(null);
  };

  const handleUploadImage = async (file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const saved = await saveLocalMediaFile(
      file,
      isEvents ? 'images/events' : 'images/promotions',
    );
    setImagePath(saved.repoRelativePath);
    setLocalMediaId(saved.id);
  };

  const handleSaveEntry = () => {
    if (!title.trim() || !bodyText.trim()) {
      setErrorMsg('Please enter both a title and description.');
      return;
    }
    setErrorMsg(null);

    if (isEvents) {
      if (editingId) {
        updateDraft((prev) => ({
          ...prev,
          events: prev.events.map((ev) =>
            ev.id === editingId
              ? {
                  ...ev,
                  title: title.trim(),
                  dateLabel: dateLabel.trim(),
                  location: location.trim(),
                  description: bodyText.trim(),
                  linkUrl: linkUrl.trim(),
                  linkLabel: linkLabel.trim() || 'Event details',
                  featured,
                  published,
                  imagePath,
                  imageAlt: title.trim(),
                  localMediaId,
                }
              : ev,
          ),
        }));
      } else {
        const entry: CmsEventItem = {
          id: `event-${Date.now().toString(36)}`,
          title: title.trim(),
          dateLabel: dateLabel.trim(),
          location: location.trim(),
          description: bodyText.trim(),
          imagePath,
          imageAlt: title.trim(),
          localMediaId,
          linkUrl: linkUrl.trim(),
          linkLabel: linkLabel.trim() || 'Event details',
          featured,
          published,
          displayOrder: draftConfig.events.length + 1,
        };
        updateDraft((prev) => ({...prev, events: [...prev.events, entry]}));
      }
      setSavedMsg('Event saved to draft.');
    } else {
      if (editingId) {
        updateDraft((prev) => ({
          ...prev,
          announcements: prev.announcements.map((ann) =>
            ann.id === editingId
              ? {
                  ...ann,
                  title: title.trim(),
                  dateLabel: dateLabel.trim(),
                  summary: bodyText.trim(),
                  linkUrl: linkUrl.trim(),
                  linkLabel: linkLabel.trim() || 'Learn more',
                  featured,
                  published,
                  imagePath,
                  imageAlt: title.trim(),
                  localMediaId,
                }
              : ann,
          ),
        }));
      } else {
        const entry: CmsAnnouncementItem = {
          id: `ann-${Date.now().toString(36)}`,
          title: title.trim(),
          dateLabel: dateLabel.trim(),
          summary: bodyText.trim(),
          imagePath,
          imageAlt: title.trim(),
          localMediaId,
          linkUrl: linkUrl.trim(),
          linkLabel: linkLabel.trim() || 'Learn more',
          featured,
          published,
          displayOrder: draftConfig.announcements.length + 1,
        };
        updateDraft((prev) => ({
          ...prev,
          announcements: [...prev.announcements, entry],
        }));
      }
      setSavedMsg('Announcement saved to draft.');
    }

    resetForm();
  };

  const handleTogglePublished = (id: string) => {
    if (isEvents) {
      updateDraft((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === id ? {...e, published: !e.published} : e,
        ),
      }));
    } else {
      updateDraft((prev) => ({
        ...prev,
        announcements: prev.announcements.map((a) =>
          a.id === id ? {...a, published: !a.published} : a,
        ),
      }));
    }
  };

  const handleDelete = (id: string) => {
    if (isEvents) {
      updateDraft((prev) => ({
        ...prev,
        events: prev.events
          .filter((e) => e.id !== id)
          .map((e, i) => ({...e, displayOrder: i + 1})),
      }));
    } else {
      updateDraft((prev) => ({
        ...prev,
        announcements: prev.announcements
          .filter((a) => a.id !== id)
          .map((a, i) => ({...a, displayOrder: i + 1})),
      }));
    }
    setConfirmDeleteId(null);
    if (editingId === id) resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {isEvents ? 'Events Management' : 'Announcements'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {isEvents
              ? 'Publish verified events, tasting nights, or pop-up appearances with dates and optional images.'
              : 'Manage official opening announcements, seasonal specials, and business updates.'}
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
            <span>Preview Public Page</span>
          </button>
          <button
            type="button"
            onClick={() => {
              saveDraftAndPublishLocally();
              setSavedMsg(
                `${isEvents ? 'Events' : 'Announcements'} saved to local public preview.`,
              );
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save &amp; Publish Locally</span>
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

      {/* Editor Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            {editingId
              ? isEvents
                ? 'Edit Event'
                : 'Edit Announcement'
              : isEvents
                ? 'Create Event'
                : 'Create Announcement'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-medium text-slate-600 underline cursor-pointer"
            >
              Cancel editing
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ea-title" className="block text-xs font-medium text-slate-700 mb-1">
              Title *
            </label>
            <input
              id="ea-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="ea-date" className="block text-xs font-medium text-slate-700 mb-1">
              Date / Schedule Label
            </label>
            <input
              id="ea-date"
              type="text"
              placeholder="e.g., Saturday, May 16 · 5:00 PM"
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          {isEvents && (
            <div>
              <label htmlFor="ea-loc" className="block text-xs font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                id="ea-loc"
                type="text"
                placeholder="Regina, SK"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          )}

          <div>
            <label htmlFor="ea-link" className="block text-xs font-medium text-slate-700 mb-1">
              Optional External Info URL
            </label>
            <input
              id="ea-link"
              type="url"
              placeholder="https://..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="ea-body" className="block text-xs font-medium text-slate-700 mb-1">
              Description *
            </label>
            <textarea
              id="ea-body"
              rows={3}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-1">
          <label className="flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Published (visible on public site)</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Featured</span>
          </label>
          <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{imagePath ? 'Change Image' : 'Optional Image'}</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => void handleUploadImage(e.target.files?.[0])}
              className="sr-only"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={handleSaveEntry}
          className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>
            {editingId
              ? 'Update Entry'
              : isEvents
                ? 'Add Event'
                : 'Add Announcement'}
          </span>
        </button>
      </div>

      {/* List */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          {isEvents ? 'Events' : 'Announcements'} ({items.length})
        </h3>

        {items.length === 0 ? (
          <p className="text-sm text-slate-500">
            No entries published yet. The public website invites visitors to
            follow Spiced Spoon on Instagram and Facebook.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {items.map((entry) => {
              const summaryText =
                'description' in entry ? entry.description : entry.summary;
              return (
                <div
                  key={entry.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {(entry.imagePath || entry.localMediaId) && (
                      <div className="w-16 h-12 rounded overflow-hidden border border-slate-200 shrink-0">
                        <ResilientImage
                          src={entry.imagePath}
                          localMediaId={entry.localMediaId}
                          alt={entry.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {entry.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {entry.dateLabel || 'No date set'}
                        {entry.featured ? ' · Featured' : ''}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                        {summaryText}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTogglePublished(entry.id)}
                      className={`px-2.5 py-1 rounded border text-xs font-medium cursor-pointer ${
                        entry.published
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-100 text-slate-600'
                      }`}
                    >
                      {entry.published ? 'Published' : 'Unpublished'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(entry.id);
                        setTitle(entry.title);
                        setDateLabel(entry.dateLabel);
                        setLocation('location' in entry ? entry.location : '');
                        setBodyText(summaryText);
                        setLinkUrl(entry.linkUrl);
                        setLinkLabel(entry.linkLabel);
                        setFeatured(entry.featured);
                        setPublished(entry.published);
                        setImagePath(entry.imagePath);
                        setLocalMediaId(entry.localMediaId ?? null);
                      }}
                      className="px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    {confirmDeleteId === entry.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded border border-slate-200 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(entry.id)}
                        aria-label={`Delete ${entry.title}`}
                        className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
