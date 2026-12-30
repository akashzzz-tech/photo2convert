import { useState } from 'react';
import { Loader2, RotateCw } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { validatePdfFile } from '../utils/fileHelpers';
import { renderPdfThumbnails, rotatePdfFile } from '../utils/pdfTools';

export default function RotatePdfPage() {
  const [file, setFile] = useState(null);
  const [thumbs, setThumbs] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [rotations, setRotations] = useState({});
  const [loading, setLoading] = useState(false);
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
    setLoading(true);
    try {
      const data = await renderPdfThumbnails(f, 30);
      setFile(f);
      setThumbs(data.thumbs);
      setTotalPages(data.totalPages);
      setRotations({});
      setResult(null);
    } catch {
      showToast('Could not render PDF pages.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const rotatePage = (pageNum) => {
    setRotations((prev) => ({
      ...prev,
      [pageNum]: ((prev[pageNum] || 0) + 90) % 360,
    }));
  };

  const rotateAll = () => {
    setRotations((prev) => {
      const next = { ...prev };
      for (let i = 1; i <= totalPages; i++) {
        next[i] = ((next[i] || 0) + 90) % 360;
      }
      return next;
    });
  };

  const handleApply = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await rotatePdfFile(file, rotations);
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
    } catch (err) {
      showToast(err.message || 'Failed to rotate PDF.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Rotate PDF Pages Online — Free & Private"
        description="Rotate individual or all PDF pages 90, 180, or 270 degrees directly in your browser."
        canonicalPath="/rotate-pdf"
      />
      <ToolPageHeader
        badge="Rotate PDF"
        icon={RotateCw}
        title="Rotate PDF Pages"
        subtitle="Fix upside-down or sideways PDF pages individually or all at once."
      />

      <div className="space-y-6">
        {!file && <PdfUploadBox onFilesSelected={handleSelect} />}

        {file && !result && (
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{file.name}</h3>
                <p className="text-xs text-slate-500">
                  {totalPages} pages {totalPages > 30 ? '(showing first 30)' : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={rotateAll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Rotate All +90&deg;
                </button>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-xs font-semibold text-slate-500 hover:underline"
                >
                  Change file
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {thumbs.map((t) => {
                const deg = rotations[t.pageNumber] || 0;
                return (
                  <div
                    key={t.pageNumber}
                    onClick={() => rotatePage(t.pageNumber)}
                    className="cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex h-36 items-center justify-center overflow-hidden">
                      <img
                        src={t.url}
                        alt={`Page ${t.pageNumber}`}
                        style={{ transform: `rotate(${deg}deg)` }}
                        className="max-h-full max-w-full rounded object-contain transition-transform duration-200"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span>Page {t.pageNumber}</span>
                      <span className="text-blue-600 dark:text-blue-400">{deg}&deg;</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={handleApply}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCw className="h-4 w-4" />}
              Save Rotated PDF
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
