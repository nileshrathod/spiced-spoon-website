import {useMemo, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  ExternalLink,
  FileText,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {useSiteContent} from '../../context/SiteContentContext';
import {useResolvedAssetUrl} from '../../hooks/useLocalMediaUrl';
import type {CmsPdfMenu} from '../../types/cms';
import {
  deleteLocalMediaRecord,
  saveLocalMediaFile,
  validatePdfFile,
} from '../../utils/localMediaStore';

function PdfRowPreviewActions({pdf}: {pdf: CmsPdfMenu}) {
  const url = useResolvedAssetUrl(pdf.filePath, pdf.localMediaId);
  if (!url) return null;
  return (
    <div className="flex items-center gap-2">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Open</span>
      </a>
      <a
        href={url}
        download={pdf.fileName}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Download</span>
      </a>
    </div>
  );
}

export function AdminPdfMenuSection() {
  const {draftConfig, updateDraft, saveDraftAndPublishLocally} = useSiteContent();
  const [displayName, setDisplayName] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(true);
  const [selectedPdfId, setSelectedPdfId] = useState<string | null>(
    draftConfig.pdfMenus[0]?.id ?? null,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const sortedPdfs = useMemo(
    () => [...draftConfig.pdfMenus].sort((a, b) => a.displayOrder - b.displayOrder),
    [draftConfig.pdfMenus],
  );

  const previewPdf =
    sortedPdfs.find((p) => p.id === selectedPdfId) ?? sortedPdfs[0] ?? null;
  const previewUrl = useResolvedAssetUrl(
    previewPdf?.filePath ?? null,
    previewPdf?.localMediaId ?? null,
  );

  const handleUploadNewPdf = async (file: File | undefined) => {
    if (!file) return;
    const err = validatePdfFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const saved = await saveLocalMediaFile(file, 'pdfs');
    const newId = `pdf-${Date.now().toString(36)}`;
    const newEntry: CmsPdfMenu = {
      id: newId,
      displayName: displayName.trim() || file.name.replace(/\.pdf$/i, ''),
      description: description.trim(),
      filePath: saved.repoRelativePath,
      fileName: saved.fileName,
      localMediaId: saved.id,
      fileSizeBytes: saved.sizeBytes,
      featured: featured || sortedPdfs.length === 0,
      displayOrder: sortedPdfs.length + 1,
      updatedAt: new Date().toISOString(),
    };

    updateDraft((prev) => ({
      ...prev,
      pdfMenus: [
        ...prev.pdfMenus.map((p) =>
          newEntry.featured ? {...p, featured: false} : p,
        ),
        newEntry,
      ],
    }));

    setDisplayName('');
    setDescription('');
    setSelectedPdfId(newId);
    setSavedMsg(
      `PDF "${newEntry.displayName}" added to browser draft. Export Deployment Package (.zip) to include it in GitHub Pages.`,
    );
  };

  const handleReplacePdfFile = async (pdfId: string, file: File | undefined) => {
    if (!file) return;
    const err = validatePdfFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const existing = sortedPdfs.find((p) => p.id === pdfId);
    if (existing?.localMediaId) {
      await deleteLocalMediaRecord(existing.localMediaId);
    }
    const saved = await saveLocalMediaFile(file, 'pdfs');
    updateDraft((prev) => ({
      ...prev,
      pdfMenus: prev.pdfMenus.map((p) =>
        p.id === pdfId
          ? {
              ...p,
              filePath: saved.repoRelativePath,
              fileName: saved.fileName,
              localMediaId: saved.id,
              fileSizeBytes: saved.sizeBytes,
              updatedAt: new Date().toISOString(),
            }
          : p,
      ),
    }));
    setSavedMsg('PDF file replaced in draft.');
  };

  const handleMove = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sortedPdfs.length) return;
    const copy = [...sortedPdfs];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    updateDraft((prev) => ({
      ...prev,
      pdfMenus: copy.map((p, i) => ({...p, displayOrder: i + 1})),
    }));
  };

  const handleDelete = async (pdfId: string) => {
    const existing = sortedPdfs.find((p) => p.id === pdfId);
    if (existing?.localMediaId) {
      await deleteLocalMediaRecord(existing.localMediaId);
    }
    updateDraft((prev) => ({
      ...prev,
      pdfMenus: prev.pdfMenus
        .filter((p) => p.id !== pdfId)
        .map((p, idx) => ({...p, displayOrder: idx + 1})),
    }));
    setConfirmDeleteId(null);
    if (selectedPdfId === pdfId) setSelectedPdfId(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">PDF Menu Management</h2>
          <p className="text-sm text-slate-600 mt-1">
            Upload, preview, replace, and order downloadable PDF menus for your
            public Menu section.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            saveDraftAndPublishLocally();
            setSavedMsg('PDF menu settings saved to local public preview.');
          }}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>Save &amp; Publish Locally</span>
        </button>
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

      {/* Upload Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Upload PDF Menu</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pdf-display-name" className="block text-xs font-medium text-slate-700 mb-1">
              Menu Display Name
            </label>
            <input
              id="pdf-display-name"
              type="text"
              placeholder="e.g., Main Dining Menu (PDF)"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="pdf-desc" className="block text-xs font-medium text-slate-700 mb-1">
              Short Description
            </label>
            <input
              id="pdf-desc"
              type="text"
              placeholder="e.g., Printable full menu with seasonal dishes"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Mark as Featured / Current Menu</span>
          </label>

          <label className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Select &amp; Upload PDF (.pdf)</span>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => void handleUploadNewPdf(e.target.files?.[0])}
              className="sr-only"
            />
          </label>
        </div>

        <p className="text-xs text-slate-500">
          Static Hosting Note: Uploaded PDFs are stored locally in this browser
          for preview. Use <strong>Import and Export → Export Deployment Package (.zip)</strong> to
          bundle the PDF into <code>public/pdfs/</code> before pushing to GitHub Pages.
        </p>
      </div>

      {/* Existing PDFs + Inline Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-base font-semibold text-slate-900">
            Configured PDF Menus ({sortedPdfs.length})
          </h3>

          {sortedPdfs.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              No PDF menus uploaded yet. The public website currently displays a
              clean &ldquo;PDF Menu Coming Soon&rdquo; notice.
            </div>
          ) : (
            <div className="space-y-3">
              {sortedPdfs.map((pdf, idx) => (
                <div
                  key={pdf.id}
                  className={`rounded-xl border p-4 space-y-3 ${
                    previewPdf?.id === pdf.id
                      ? 'border-[#6B1D2F] bg-slate-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <input
                        type="text"
                        aria-label="PDF display name"
                        value={pdf.displayName}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            pdfMenus: prev.pdfMenus.map((p) =>
                              p.id === pdf.id
                                ? {...p, displayName: e.target.value}
                                : p,
                            ),
                          }))
                        }
                        className="w-full min-h-[34px] px-2.5 rounded border border-slate-300 text-sm font-semibold text-slate-900 bg-white"
                      />
                      <input
                        type="text"
                        aria-label="PDF description"
                        placeholder="Short description"
                        value={pdf.description}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            pdfMenus: prev.pdfMenus.map((p) =>
                              p.id === pdf.id
                                ? {...p, description: e.target.value}
                                : p,
                            ),
                          }))
                        }
                        className="w-full min-h-[32px] px-2.5 rounded border border-slate-200 text-xs text-slate-700 bg-white"
                      />
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {pdf.fileName}
                        {pdf.fileSizeBytes
                          ? ` · ${(pdf.fileSizeBytes / 1024).toFixed(0)} KB`
                          : ''}
                        {pdf.localMediaId
                          ? ' · Local browser draft (export .zip to deploy)'
                          : ' · Deployed static asset'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedPdfId(pdf.id)}
                        className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            pdfMenus: prev.pdfMenus.map((p) => ({
                              ...p,
                              featured: p.id === pdf.id,
                            })),
                          }))
                        }
                        className={`px-2.5 py-1 rounded border text-xs font-medium cursor-pointer ${
                          pdf.featured
                            ? 'border-[#6B1D2F] bg-[#6B1D2F] text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        {pdf.featured ? 'Current Featured' : 'Set Featured'}
                      </button>
                      <label className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
                        Replace PDF
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={(e) =>
                            void handleReplacePdfFile(pdf.id, e.target.files?.[0])
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>

                    <div className="flex items-center gap-1">
                      <PdfRowPreviewActions pdf={pdf} />
                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move PDF up"
                        className="p-1.5 rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === sortedPdfs.length - 1}
                        aria-label="Move PDF down"
                        className="p-1.5 rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      {confirmDeleteId === pdf.id ? (
                        <button
                          type="button"
                          onClick={() => void handleDelete(pdf.id)}
                          className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(pdf.id)}
                          aria-label="Remove PDF"
                          className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              PDF Preview
            </h3>
            {previewPdf && previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B1D2F] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in New Tab</span>
              </a>
            )}
          </div>

          {previewPdf && previewUrl ? (
            <iframe
              src={previewUrl}
              title={previewPdf.displayName}
              className="w-full h-[420px] rounded-lg border border-slate-200 bg-slate-50"
            />
          ) : (
            <div className="h-[420px] rounded-lg border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-6 text-center text-slate-500">
              <FileText className="w-8 h-8 mb-2 opacity-60" />
              <p className="text-sm font-medium">Select or upload a PDF menu to preview it here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
