import { useState } from 'react';
import { Loader2, Scissors } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { getPdfPageCount, splitPdfFile } from '../utils/pdfTools';

export default function SplitPdfPage() {
  const [fileInfo, setFileInfo] = useState(null);
  const [mode, setMode] = useState('range');
  const [rangeText, setRangeText] = useState('1');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ percent: 0, message: '' });
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSelect = async (selected) => {
    const f = selected[0];
    const check = validatePdfFile(f);
    if (!check.valid) return showToast(check.error, 'error');
    try {
      const pageCount = await getPdfPageCount(f);
      setFileInfo({ file: f, name: f.name, size: f.size, pageCount });
      setRangeText(pageCount > 1 ? `1-${Math.min(2, pageCount)}` : '1');
      setResult(null);
    } catch {
      showToast('Could not read PDF file.', 'error');
    }
  };

  const handleSplit = async () => {
    if (!fileInfo) return;
    setLoading(true);
    try {
      const res = await splitPdfFile(fileInfo.file, mode, rangeText, (percent, message) =>
        setProgress({ percent, message })
      );
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
    } catch (err) {
      showToast(err.message || 'Split failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Split PDF Online — Extract Pages Free"
        description="Extract specific page ranges or split every page of a PDF into separate PDF files in your browser."
        canonicalPath="/split-pdf"
      />
      <ToolPageHeader
        badge="Split PDF"
        icon={Scissors}
        title="Split &amp; Extract PDF Pages"
        subtitle="Extract a custom page range into a new PDF or burst every page into individual PDFs."
      />

      <div className="space-y-6">
        {!fileInfo && <PdfUploadBox onFilesSelected={handleSelect} />}

        {fileInfo && !result && (
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{fileInfo.name}</h3>
                <p className="text-xs text-slate-500">
                  {fileInfo.pageCount} pages &bull; {formatBytes(fileInfo.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFileInfo(null)}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Change file
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('range')}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === 'range'
                    ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/50'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">
                  Extract Page Range
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Pick pages like 1-3, 5, 8 into one PDF.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('all')}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === 'all'
                    ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/50'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">
                  Split All Pages (ZIP)
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Save each page as its own separate PDF.
                </p>
              </button>
            </div>

            {mode === 'range' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Pages to extract (1 to {fileInfo.pageCount})
                </label>
                <input
                  type="text"
                  value={rangeText}
                  onChange={(e) => setRangeText(e.target.value)}
                  placeholder="e.g. 1-3, 5"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            )}

            {loading && (
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {progress.message} ({progress.percent}%)
              </p>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleSplit}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scissors className="h-4 w-4" />}
              Split PDF
            </button>
          </div>
        )}

        <ToolResultCard
          result={result}
          onReset={() => {
            if (result?.url) URL.revokeObjectURL(result.url);
            setResult(null);
            setFileInfo(null);
          }}
        />
      </div>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
