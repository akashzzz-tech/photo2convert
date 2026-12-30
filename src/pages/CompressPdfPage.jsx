import { useState } from 'react';
import { Loader2, Minimize2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { compressPdfFile } from '../utils/pdfTools';

export default function CompressPdfPage() {
  const [file, setFile] = useState(null);
  const [level, setLevel] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ percent: 0, message: '' });
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSelect = (selected) => {
    const f = selected[0];
    const check = validatePdfFile(f);
    if (!check.valid) return showToast(check.error, 'error');
    setFile(f);
    setResult(null);
  };

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await compressPdfFile(file, level, (percent, message) =>
        setProgress({ percent, message })
      );
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
    } catch (err) {
      showToast(err.message || 'Compression failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Compress PDF Online — Reduce PDF File Size Free"
        description="Reduce PDF file size directly in your browser while preserving readability. Fast, free, and private."
        canonicalPath="/compress-pdf"
      />
      <ToolPageHeader
        badge="Compress PDF"
        icon={Minimize2}
        title="Compress PDF File Size"
        subtitle="Shrink large PDFs for email, portals, and fast sharing without uploading your document."
      />

      <div className="space-y-6">
        {!file && <PdfUploadBox onFilesSelected={handleSelect} />}

        {file && !result && (
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{file.name}</h3>
                <p className="text-xs text-slate-500">Original size: {formatBytes(file.size)}</p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Change file
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'high', title: 'Maximum Compression', desc: 'Smallest file size' },
                { id: 'medium', title: 'Recommended', desc: 'Good quality & smaller size' },
                { id: 'low', title: 'High Quality', desc: 'Light optimization' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLevel(opt.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    level === opt.id
                      ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/50'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {opt.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{opt.desc}</div>
                </button>
              ))}
            </div>

            {loading && (
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {progress.message} ({progress.percent}%)
              </p>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleCompress}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Minimize2 className="h-4 w-4" />
              )}
              Compress PDF Now
            </button>
          </div>
        )}

        <ToolResultCard
          result={result}
          onReset={() => {
            if (result?.url) URL.revokeObjectURL(result.url);
            setResult(null);
            setFile(null);
          }}
        />
      </div>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
