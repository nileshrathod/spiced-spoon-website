import {type FormEvent, useState} from 'react';
import {ArrowLeft, ShieldAlert} from 'lucide-react';
import {useSiteContent} from '../context/SiteContentContext';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';

interface AdminEntryScreenProps {
  onEnterStudio: (operatorName: string) => void;
  onReturnPublic: () => void;
}

export function AdminEntryScreen({
  onEnterStudio,
  onReturnPublic,
}: AdminEntryScreenProps) {
  const {draftConfig} = useSiteContent();
  const [operatorName, setOperatorName] = useState('Store Owner');
  const logoSrc = useResolvedAssetUrl(
    draftConfig.business.logoPath,
    draftConfig.business.logoLocalMediaId,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onEnterStudio(operatorName.trim() || 'Store Owner');
  };

  return (
    <div className="ss-admin-root min-h-screen bg-slate-100 text-slate-900 flex flex-col justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-3">
            {logoSrc && (
              <img
                src={logoSrc}
                alt={draftConfig.business.logoAlt}
                width={96}
                height={36}
                className="h-9 w-auto max-w-[110px] rounded-md object-contain shrink-0"
              />
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Content Studio
              </p>
              <h1 className="text-xl font-bold text-slate-900">
                {draftConfig.business.businessName} Admin
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onReturnPublic}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Public Site</span>
          </button>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <p className="font-semibold">
              Static Hosting &amp; Security Notice
            </p>
            <p>
              This website runs as a static GitHub Pages site with no backend
              server or database. Browser-only admin controls cannot enforce real
              authentication or protect private credentials, so no fake password
              prompt is used.
            </p>
            <p>
              Changes saved here update your local browser draft and preview. To
              publish permanently for all public visitors, export the Deployment
              Package (.zip) from <strong>Import and Export</strong> and push it
              to your GitHub repository.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-operator-name"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Session label (stored locally for this session)
            </label>
            <input
              id="admin-operator-name"
              type="text"
              value={operatorName}
              onChange={(e) => setOperatorName(e.target.value)}
              placeholder="e.g., Store Owner"
              className="w-full min-h-[42px] px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onReturnPublic}
              className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Return to Website
            </button>
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Enter Admin Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
