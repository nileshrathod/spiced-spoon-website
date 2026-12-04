import {useEffect} from 'react';
import {Download, ExternalLink, FileText, X} from 'lucide-react';
import {useResolvedAssetUrl} from '../hooks/useLocalMediaUrl';
import type {CmsPdfMenu} from '../types/cms';

interface PdfMenuViewerModalProps {
  menus: CmsPdfMenu[];
  activeMenuId: string | null;
  onSelectMenu: (id: string) => void;
  onClose: () => void;
}

export function PdfMenuViewerModal({
  menus,
  activeMenuId,
  onSelectMenu,
  onClose,
}: PdfMenuViewerModalProps) {
  const activeMenu =
    menus.find((m) => m.id === activeMenuId) ?? menus[0] ?? null;
  const resolvedUrl = useResolvedAssetUrl(
    activeMenu?.filePath ?? null,
    activeMenu?.localMediaId ?? null,
  );

  useEffect(() => {
    if (!activeMenuId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeMenuId, onClose]);

  if (!activeMenuId || !activeMenu) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`PDF Menu: ${activeMenu.displayName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] text-[var(--ss-text)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--ss-border)]">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-[var(--ss-burgundy)] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold truncate">
                {activeMenu.displayName}
              </h3>
              {activeMenu.description && (
                <p className="text-xs text-[var(--ss-text-muted)] truncate">
                  {activeMenu.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {resolvedUrl && (
              <>
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-[var(--ss-border)] bg-[var(--ss-surface-alt)] text-xs font-semibold text-[var(--ss-text)] hover:opacity-90 whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
                <a
                  href={resolvedUrl}
                  download={activeMenu.fileName || 'spiced-spoon-menu.pdf'}
                  className="ss-btn inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 bg-[var(--ss-burgundy)] text-xs font-semibold text-[var(--ss-on-accent)] hover:bg-[var(--ss-burgundy-hover)] whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF menu viewer"
              className="ss-btn inline-flex items-center justify-center min-h-[42px] min-w-[42px] border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-[var(--ss-text)] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {menus.length > 1 && (
          <div className="flex items-center gap-2 px-4 sm:px-6 py-2.5 border-b border-[var(--ss-border)] bg-[var(--ss-surface-alt)] overflow-x-auto">
            {menus.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMenu(m.id)}
                className={`ss-btn px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  m.id === activeMenu.id
                    ? 'bg-[var(--ss-burgundy)] text-[var(--ss-on-accent)]'
                    : 'bg-[var(--ss-surface)] border border-[var(--ss-border)] text-[var(--ss-text-muted)]'
                }`}
              >
                {m.displayName}
              </button>
            ))}
          </div>
        )}

        <div className="flex-1 bg-[var(--ss-bg)] flex flex-col">
          {resolvedUrl ? (
            <iframe
              src={resolvedUrl}
              title={activeMenu.displayName}
              className="w-full h-full border-0"
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <FileText className="w-10 h-10 text-[var(--ss-text-muted)] mb-3" />
              <p className="text-base font-medium text-[var(--ss-text)]">
                PDF file preview is unavailable.
              </p>
              <p className="mt-1 text-sm text-[var(--ss-text-muted)]">
                Please upload or deploy the PDF file in the Admin Panel.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
