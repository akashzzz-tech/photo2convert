import { CheckCircle2, Download, FileArchive, FileText, RefreshCw, X } from 'lucide-react';
import { downloadBlob, formatBytes } from '../../utils/fileHelpers';

export default function PdfResultModal({ result, onClose, onReset }) {
  if (!result) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="PDF Conversion Result"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Your {result.isZip ? 'PDF Bundle is' : 'PDF is'} Ready!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {result.filename} &bull; {formatBytes(result.size)} &bull;{' '}
                {result.pageCount} {result.isZip ? 'PDF files' : result.pageCount === 1 ? 'page' : 'pages'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Preview Area */}
        <div className="flex-1 overflow-y-auto bg-slate-100 p-4 dark:bg-slate-950">
          {!result.isZip ? (
            <iframe
              src={result.url}
              title="Generated PDF Preview"
              className="h-[55vh] w-full rounded-2xl border border-slate-200 bg-white dark:border-slate-800"
            />
          ) : (
            <div className="mx-auto max-w-xl space-y-2.5 py-4">
              <div className="mb-4 flex items-center gap-2 rounded-2xl bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
                <FileArchive className="h-5 w-5 shrink-0" />
                <span>
                  Generated {result.individualFiles?.length} separate PDF files. Download all in a
                  ZIP archive or pick individual PDFs below:
                </span>
              </div>
              {result.individualFiles?.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {file.filename}
                      </p>
                      <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadBlob(file.blob, file.filename)}
                    className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" />
            Convert Again
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Back to Editor
            </button>
            <button
              type="button"
              onClick={() => downloadBlob(result.blob, result.filename)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:opacity-95"
            >
              <Download className="h-4 w-4" />
              Download {result.isZip ? 'ZIP' : 'PDF'} ({formatBytes(result.size)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
