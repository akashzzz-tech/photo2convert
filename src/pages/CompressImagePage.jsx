import { useState } from 'react';
import JSZip from 'jszip';
import { Download, FileArchive, Loader2, Sparkles } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import UploadDropzone from '../components/converter/UploadDropzone';
import Toast from '../components/common/Toast';
import { downloadBlob, formatBytes, validateImageFile } from '../utils/fileHelpers';
import { compressImageFile } from '../utils/imageProcessor';

export default function CompressImagePage() {
  const [files, setFiles] = useState([]);
  const [quality, setQuality] = useState(0.7);
  const [maxWidth, setMaxWidth] = useState(1920);
  const [format, setFormat] = useState('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSelect = (selected) => {
    const valid = [];
    for (const f of selected) {
      const check = validateImageFile(f);
      if (!check.valid) {
        showToast(check.error, 'error');
        continue;
      }
      valid.push(f);
    }
    if (valid.length) {
      setFiles((prev) => [...prev, ...valid]);
      setResults([]);
    }
  };

  const handleCompress = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const ext = format === 'image/webp' ? 'webp' : 'jpg';
      const out = [];
      for (const f of files) {
        const res = await compressImageFile(f, { quality, maxWidth, format });
        out.push({
          ...res,
          filename: `${f.name.replace(/\.[^.]+$/, '')}-compressed.${ext}`,
        });
      }
      setResults(out);
      showToast(`Compressed ${out.length} photo(s).`, 'success');
    } catch (err) {
      showToast(err.message || 'Image compression failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const downloadZip = async () => {
    const zip = new JSZip();
    results.forEach((r) => zip.file(r.filename, r.blob));
    const blob = await zip.generateAsync({ type: 'blob' });
    downloadBlob(blob, 'photo2pdf-compressed-images.zip');
  };

  const reset = () => {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setResults([]);
    setFiles([]);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Compress Image — Reduce Photo Size (KB/MB) Online"
        description="Reduce JPG, PNG, and WEBP photo file sizes in your browser without losing visual clarity."
        canonicalPath="/compress-image"
      />
      <ToolPageHeader
        badge="Photo Size Reducer"
        icon={Sparkles}
        title="Compress &amp; Reduce Photo Size"
        subtitle="Shrink photo file sizes in KB/MB for forms, emails, and faster uploads while keeping them sharp."
        gradient="from-emerald-600 to-teal-600"
      />

      <div className="space-y-6">
        {files.length === 0 && <UploadDropzone onFilesSelected={handleSelect} />}

        {files.length > 0 && results.length === 0 && (
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {files.length} Photo{files.length > 1 ? 's' : ''} Ready to Compress
              </h3>
              <div className="flex items-center gap-2">
                <UploadDropzone compact onFilesSelected={handleSelect} />
                <button
                  type="button"
                  onClick={reset}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Quality ({Math.round(quality * 100)}%)
                </label>
                <input
                  type="range"
                  min="0.2"
                  max="0.95"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Max Width
                </label>
                <select
                  value={maxWidth}
                  onChange={(e) => setMaxWidth(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value={0}>Keep Original Width</option>
                  <option value={1920}>1920 px (Full HD)</option>
                  <option value={1280}>1280 px (Web)</option>
                  <option value={800}>800 px (Small)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="image/jpeg">JPG (Best Compatibility)</option>
                  <option value="image/webp">WEBP (Smallest Size)</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={handleCompress}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Compress {files.length} Photo{files.length > 1 ? 's' : ''}
            </button>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Compressed {results.length} photo{results.length > 1 ? 's' : ''}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Compress More
                </button>
                {results.length > 1 && (
                  <button
                    type="button"
                    onClick={downloadZip}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <FileArchive className="h-4 w-4" />
                    Download All (ZIP)
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item, idx) => {
                const saved = Math.max(
                  0,
                  Math.round(((item.originalSize - item.compressedSize) / item.originalSize) * 100)
                );
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <img
                      src={item.url}
                      alt={item.filename}
                      className="h-40 w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-950"
                    />
                    <p className="mt-3 truncate text-sm font-bold text-slate-900 dark:text-white">
                      {item.filename}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatBytes(item.originalSize)} &rarr;{' '}
                      <strong className="text-emerald-600 dark:text-emerald-400">
                        {formatBytes(item.compressedSize)}
                      </strong>{' '}
                      (-{saved}%)
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadBlob(item.blob, item.filename)}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 text-xs font-semibold text-slate-800 hover:bg-emerald-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
