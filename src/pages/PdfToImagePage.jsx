import { useState } from 'react';
import { Download, FileArchive, FileText, Loader2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import Toast from '../components/common/Toast';
import { downloadBlob, formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { pdfToImages } from '../utils/pdfTools';

export default function PdfToImagePage() {
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState('image/jpeg');
  const [scale, setScale] = useState(2);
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

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await pdfToImages(file, { format, quality: 0.92, scale }, (percent, message) =>
        setProgress({ percent, message })
      );
      setResult(res);
    } catch (err) {
      showToast(err.message || 'Failed to export PDF pages.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="PDF to Image Converter — Export PDF Pages to JPG & PNG"
        description="Convert PDF pages into high-resolution JPG, PNG, or WEBP images directly in your browser."
        canonicalPath="/pdf-to-image"
      />
      <ToolPageHeader
        badge="PDF to Image"
        icon={FileText}
        title="PDF to Image Converter"
        subtitle="Extract every page of your PDF as crisp JPG, PNG, or WEBP images."
      />

      <div className="space-y-6">
        {!file && <PdfUploadBox onFilesSelected={handleSelect} />}

        {file && !result && (
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{file.name}</h3>
                <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Change file
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Image Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="image/jpeg">JPG (Recommended)</option>
                  <option value="image/png">PNG (Lossless)</option>
                  <option value="image/webp">WEBP (Modern)</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Resolution
                </label>
                <select
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value={1.5}>Standard (150 DPI)</option>
                  <option value={2}>High (200 DPI)</option>
                  <option value={3}>Ultra HD (300 DPI)</option>
                </select>
              </div>
            </div>

            {loading && (
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {progress.message} ({progress.percent}%)
              </p>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleConvert}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              Convert PDF to Images
            </button>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Extracted {result.images.length} images
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    result.images.forEach((img) => URL.revokeObjectURL(img.url));
                    setResult(null);
                    setFile(null);
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Convert Another
                </button>
                <button
                  type="button"
                  onClick={() => downloadBlob(result.zipBlob, result.zipFilename)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <FileArchive className="h-4 w-4" />
                  Download All (ZIP &bull; {formatBytes(result.zipSize)})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {result.images.map((img) => (
                <div
                  key={img.pageNumber}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <img
                    src={img.url}
                    alt={img.filename}
                    className="h-40 w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-950"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Page {img.pageNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => downloadBlob(img.blob, img.filename)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-blue-600 hover:bg-blue-600 hover:text-white dark:bg-blue-950 dark:text-blue-400"
                    >
                      <Download className="h-3 w-3" />
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
