import {useState} from 'react';
import {
  AlertTriangle,
  Archive,
  Check,
  Download,
  FileJson,
  Upload,
} from 'lucide-react';
import {useSiteContent} from '../../context/SiteContentContext';
import type {CmsSiteConfig} from '../../types/cms';
import {validateImportedSiteConfig} from '../../utils/configValidation';

export function AdminImportExportSection() {
  const {
    draftConfig,
    exportConfigJson,
    exportDeploymentZip,
    importConfigJson,
    saveDraftAndPublishLocally,
    discardDraftChanges,
    hasUnpublishedDraftChanges,
  } = useSiteContent();

  const [zipStatus, setZipStatus] = useState<string | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [pendingImport, setPendingImport] = useState<{
    rawText: string;
    fileName: string;
    parsed: CmsSiteConfig;
  } | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  const handleExportZip = async () => {
    const result = await exportDeploymentZip('draft');
    setZipStatus(
      `Exported spiced-spoon-deploy-package.zip (${result.fileCount} files, including ${result.mediaCount} newly uploaded media file(s)). Extract into your repository root and push to GitHub main branch.`,
    );
  };

  const handleSelectImportFile = async (file: File | undefined) => {
    if (!file) return;
    setImportErrors([]);
    setImportSuccess(null);

    let text: string;
    try {
      text = await file.text();
    } catch {
      setImportErrors(['Unable to read the selected file.']);
      return;
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(text);
    } catch (err) {
      setImportErrors([
        `Invalid JSON file: ${err instanceof Error ? err.message : 'Syntax error.'}`,
      ]);
      return;
    }

    const validation = validateImportedSiteConfig(rawJson);
    if (!validation.valid || !validation.config) {
      setImportErrors(validation.errors);
      return;
    }

    setPendingImport({
      rawText: text,
      fileName: file.name,
      parsed: validation.config,
    });
  };

  const handleConfirmImport = (target: 'draft' | 'published') => {
    if (!pendingImport) return;
    const res = importConfigJson(pendingImport.rawText, target);
    if (!res.ok) {
      setImportErrors(res.errors);
      return;
    }
    setImportSuccess(
      `Imported "${pendingImport.fileName}" into ${
        target === 'published' ? 'local published preview & draft' : 'working draft'
      }.`,
    );
    setPendingImport(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
        <h2 className="text-xl font-bold text-slate-900">
          Import, Export &amp; GitHub Pages Publishing
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl">
          Because Spiced Spoon runs on static GitHub Pages without a backend
          database, edits saved in the Admin Panel live in this browser until
          you export them and push to your GitHub repository.
        </p>
      </div>

      {/* Draft vs Local Published Controls */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Browser Draft Status
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            {hasUnpublishedDraftChanges
              ? 'You have draft changes that have not yet been applied to your local public preview.'
              : 'Your browser draft and local public preview are currently in sync.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {hasUnpublishedDraftChanges && (
            <button
              type="button"
              onClick={discardDraftChanges}
              className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Discard Draft
            </button>
          )}
          <button
            type="button"
            onClick={() => saveDraftAndPublishLocally()}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            Apply Draft to Local Preview
          </button>
        </div>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#6B1D2F]">
            <Archive className="w-5 h-5" aria-hidden="true" />
            <h3 className="text-base font-semibold text-slate-900">
              Export GitHub Deployment Package (.zip)
            </h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Packages <code>src/content/publishedSiteConfig.json</code> together
            with all locally uploaded gallery images, logos, dish photos, and PDF
            menus under <code>public/</code>, ready to extract into your GitHub
            repository root.
          </p>
          <button
            type="button"
            onClick={() => void handleExportZip()}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Deployment Package (.zip)</span>
          </button>

          {zipStatus && (
            <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{zipStatus}</span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-slate-800">
            <FileJson className="w-5 h-5" aria-hidden="true" />
            <h3 className="text-base font-semibold text-slate-900">
              Export Website Content (.json)
            </h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Download a standalone JSON backup of your theme, homepage, menu,
            gallery metadata, events, announcements, and business settings. Note:
            binary image/PDF uploads are included in the <code>.zip</code> package,
            not inside the plain JSON file.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => exportConfigJson('draft')}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Current Draft (.json)</span>
            </button>
            <button
              type="button"
              onClick={() => exportConfigJson('published')}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Local Published (.json)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Import JSON */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          Import Website Content (.json)
        </h3>
        <p className="text-sm text-slate-600">
          Restore a previously exported <code>spiced-spoon-content-*.json</code>{' '}
          or <code>publishedSiteConfig.json</code> file. Files are validated
          before prompting for confirmation.
        </p>

        <label className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800 cursor-pointer">
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>Select JSON File to Import</span>
          <input
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              void handleSelectImportFile(e.target.files?.[0]);
              e.target.value = '';
            }}
            className="sr-only"
          />
        </label>

        {importErrors.length > 0 && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-1.5 text-sm text-red-900">
            <p className="font-semibold">Import validation failed:</p>
            <ul className="list-disc pl-5 space-y-0.5 text-xs">
              {importErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {pendingImport && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-950 space-y-1">
                <p className="font-semibold">
                  Confirm overwriting current settings with &ldquo;{pendingImport.fileName}&rdquo;
                </p>
                <p className="text-xs leading-relaxed">
                  Validated: Business &ldquo;{pendingImport.parsed.business.businessName}&rdquo; ·
                  Theme &ldquo;{pendingImport.parsed.theme.presetId}&rdquo; ·{' '}
                  {pendingImport.parsed.menuItems.length} menu item(s) ·{' '}
                  {pendingImport.parsed.galleryPhotos.length} gallery photo(s) ·{' '}
                  {pendingImport.parsed.events.length} event(s).
                  (Current draft has {draftConfig.menuItems.length} menu item(s).)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleConfirmImport('published')}
                className="px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-xs font-semibold cursor-pointer"
              >
                Confirm &amp; Apply to Draft + Local Preview
              </button>
              <button
                type="button"
                onClick={() => handleConfirmImport('draft')}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold cursor-pointer"
              >
                Import into Draft Only
              </button>
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="px-3 py-2 rounded-lg text-xs text-slate-600 hover:underline cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {importSuccess && (
          <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{importSuccess}</span>
          </div>
        )}
      </div>
    </div>
  );
}
