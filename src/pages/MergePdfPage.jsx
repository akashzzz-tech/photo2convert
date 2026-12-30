import { useState } from 'react';
import { ArrowDown, ArrowUp, FileText, Layers, Loader2, Trash2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { getPdfPageCount, mergePdfFiles } from '../utils/pdfTools';

export default function MergePdfPage() {
  const [files, setFiles] = useState([]);
  const [outputName, setOutputName] = useState('merged-document');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ percent: 0, message: '' });
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleAddFiles = async (selected) => {
    const added = [];
    for (const f of selected) {
      const check = validatePdfFile(f);
      if (!check.valid) {
        showToast(check.error, 'error');
        continue;
      }
      try {
        const pageCount = await getPdfPageCount(f);
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file: f,
          name: f.name,
          size: f.size,
          pageCount,
        });
      } catch {
        showToast(`Could not read "${f.name}". It may be encrypted or corrupted.`, 'error');
      }
    }
    if (added.length) setFiles((prev) => [...prev, ...added]);
  };

  const moveItem = (idx, dir) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      showToast('Please add at least 2 PDF files to merge.', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await mergePdfFiles(
        files.map((f) => f.file),
        outputName,
        (percent, message) => setProgress({ percent, message })
      );
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
    } catch (err) {
      showToast(err.message || 'Failed to merge PDFs.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    if (result?.url) URL.revokeObjectURL(result.url);
    setResult(null);
    setFiles([]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Merge PDF Files Online — Free & Private"
        description="Combine multiple PDF documents into one ordered PDF directly in your browser. No upload, no limits."
        canonicalPath="/merge-pdf"
      />
      <ToolPageHeader
        badge="Merge PDF"
        icon={Layers}
        title="Merge PDF Files"
        subtitle="Combine multiple PDF files in any order and download a single unified PDF in seconds."
      />

      <div className="space-y-6">
        <PdfUploadBox
          multiple
          onFilesSelected={handleAddFiles}
          title="Drop PDF files to merge"
          subtitle="Select 2 or more PDF files from your device"
        />

        {files.length > 0 && !result && (
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {files.length} PDFs queued (
                {files.reduce((acc, f) => acc + f.pageCount, 0)} total pages)
              </h3>
              <input
                type="text"
                value={outputName}
                onChange={(e) => setOutputName(e.target.value)}
                placeholder="merged-document"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div className="space-y-2">
              {files.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-xs font-bold text-blue-600 dark:text-blue-400">
                      {idx + 1}
                    </span>
                    <FileText className="h-5 w-5 shrink-0 text-purple-600 dark:text-purple-400" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.pageCount} pages &bull; {formatBytes(item.size)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-700"
                      aria-label="Move up"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === files.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-700"
                      aria-label="Move down"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFiles((p) => p.filter((x) => x.id !== item.id))}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-950"
                      aria-label="Remove PDF"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {loading && (
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {progress.message} ({progress.percent}%)
              </div>
            )}

            <button
              type="button"
              disabled={loading || files.length < 2}
              onClick={handleMerge}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Layers className="h-4 w-4" />}
              Merge {files.length} PDFs Now
            </button>
          </div>
        )}

        <ToolResultCard result={result} onReset={reset} />
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
