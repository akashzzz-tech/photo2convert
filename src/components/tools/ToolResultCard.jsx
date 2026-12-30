import { CheckCircle2, Download, RefreshCw } from 'lucide-react';
import { downloadBlob, formatBytes } from '../../utils/fileHelpers';

export default function ToolResultCard({ result, onReset }) {
  if (!result) return null;

  const savedPercent =
    result.originalSize && result.size < result.originalSize
      ? Math.round(((result.originalSize - result.size) / result.originalSize) * 100)
      : null;

  return (
    <div className="animate-fade-in-up rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-800/50 dark:bg-emerald-950/30">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {result.filename}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Size: <strong>{formatBytes(result.size)}</strong>
              {result.pageCount ? ` • ${result.pageCount} pages` : ''}
              {savedPercent !== null && (
                <span className="ml-2 inline-flex rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
                  -{savedPercent}% smaller
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RefreshCw className="h-4 w-4" />
              Process Another
            </button>
          )}
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, result.filename)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        </div>
      </div>

      {!result.isZip && result.url && (
        <iframe
          src={result.url}
          title="PDF Result Preview"
          className="mt-5 h-[420px] w-full rounded-2xl border border-slate-200 bg-white dark:border-slate-800"
        />
      )}
    </div>
  );
}
