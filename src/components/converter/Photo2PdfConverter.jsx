import { useEffect, useState } from 'react';
import { ArrowRight, FileCheck2, Loader2, Trash2 } from 'lucide-react';
import UploadDropzone from './UploadDropzone';
import PhotoGrid from './PhotoGrid';
import PhotoEditorModal from './PhotoEditorModal';
import PdfSettingsPanel from './PdfSettingsPanel';
import PdfResultModal from './PdfResultModal';
import Toast from '../common/Toast';
import {
  SUPPORTED_IMAGE_EXTENSIONS,
  revokePhotoUrls,
  validateImageFile,
} from '../../utils/fileHelpers';
import { readImageDimensions } from '../../utils/imageProcessor';
import { convertPhotosToPdf } from '../../utils/pdfConverter';

const DEFAULT_SETTINGS = {
  filename: 'photo2pdf-document',
  outputMode: 'combined',
  pageSize: 'a4',
  orientation: 'portrait',
  customWidth: 210,
  customHeight: 297,
  margin: 12,
  fitMode: 'contain',
  layout: 1,
  quality: 'medium',
  compress: false,
  backgroundColor: '#ffffff',
  pageNumbers: true,
  watermark: '',
  password: '',
};

export default function Photo2PdfConverter({
  accept = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
  allowedExtensions = SUPPORTED_IMAGE_EXTENSIONS,
  formatLabel = 'JPG, JPEG, PNG, WEBP',
  defaultFilter = 'none',
}) {
  const [photos, setPhotos] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [editingPhoto, setEditingPhoto] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState({ percent: 0, message: '' });
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    return () => {
      revokePhotoUrls(photos);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleFilesSelected = async (files) => {
    const validEntries = [];
    const errors = [];

    for (const file of files) {
      const check = validateImageFile(file, allowedExtensions);
      if (!check.valid) {
        errors.push(check.error);
        continue;
      }

      const objectUrl = URL.createObjectURL(file);
      try {
        const dims = await readImageDimensions(objectUrl);
        validEntries.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          name: file.name,
          size: file.size,
          originalUrl: objectUrl,
          previewUrl: objectUrl,
          width: dims.width,
          height: dims.height,
          rotation: 0,
          brightness: 0,
          contrast: 0,
          filter: defaultFilter,
          crop: { x: 0, y: 0, width: 100, height: 100 },
          resizeWidth: null,
          resizeHeight: null,
          isEdited: defaultFilter !== 'none',
        });
      } catch {
        URL.revokeObjectURL(objectUrl);
        errors.push(`Could not decode "${file.name}".`);
      }
    }

    if (validEntries.length > 0) {
      setPhotos((prev) => [...prev, ...validEntries]);
      showToast(`Added ${validEntries.length} photo${validEntries.length > 1 ? 's' : ''}.`, 'success');
    }
    if (errors.length > 0) {
      showToast(errors[0], 'error');
    }
  };

  const handleReorder = (fromIdx, toIdx) => {
    setPhotos((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(fromIdx, 1);
      updated.splice(toIdx, 0, moved);
      return updated;
    });
  };

  const handleRotate = (id) => {
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, rotation: ((p.rotation || 0) + 90) % 360, isEdited: true } : p
      )
    );
  };

  const handleSaveEdit = (id, updates) => {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Photo edits applied.', 'success');
  };

  const handleDelete = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) revokePhotoUrls([target]);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleClearAll = () => {
    revokePhotoUrls(photos);
    setPhotos([]);
    if (result?.url) URL.revokeObjectURL(result.url);
    setResult(null);
  };

  const handleConvert = async () => {
    if (photos.length === 0) {
      showToast('Please upload at least one photo first.', 'error');
      return;
    }

    setIsConverting(true);
    setProgress({ percent: 5, message: 'Preparing images...' });
    try {
      const output = await convertPhotosToPdf(photos, settings, (percent, message) => {
        setProgress({ percent, message });
      });
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(output);
    } catch (err) {
      showToast(err.message || 'Conversion failed. Please try again.', 'error');
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="space-y-6">
      {photos.length === 0 ? (
        <UploadDropzone
          onFilesSelected={handleFilesSelected}
          accept={accept}
          formatLabel={formatLabel}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Uploaded Photos Workspace */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  {photos.length}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {photos.length} {photos.length === 1 ? 'Photo' : 'Photos'} Selected
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Drag cards to reorder &bull; Click any photo to crop or enhance
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <UploadDropzone
                  compact
                  onFilesSelected={handleFilesSelected}
                  accept={accept}
                  formatLabel={formatLabel}
                />
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              </div>
            </div>

            <PhotoGrid
              photos={photos}
              onReorder={handleReorder}
              onRotate={handleRotate}
              onEdit={setEditingPhoto}
              onDelete={handleDelete}
            />
          </div>

          {/* Right: PDF Settings & Convert CTA */}
          <div className="space-y-4 lg:col-span-4">
            <PdfSettingsPanel settings={settings} onChange={setSettings} />

            {/* Progress Bar */}
            {isConverting && (
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-800/50 dark:bg-blue-950/40">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-blue-800 dark:text-blue-200">
                  <span className="flex items-center gap-1.5">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {progress.message}
                  </span>
                  <span>{progress.percent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-blue-200 dark:bg-blue-900">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-200"
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={isConverting}
              onClick={handleConvert}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01] hover:shadow-xl disabled:opacity-60"
            >
              {isConverting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Converting to PDF...
                </>
              ) : (
                <>
                  <FileCheck2 className="h-5 w-5" />
                  Convert to PDF
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Photo Editor Modal */}
      {editingPhoto && (
        <PhotoEditorModal
          photo={editingPhoto}
          onClose={() => setEditingPhoto(null)}
          onSave={handleSaveEdit}
        />
      )}

      {/* PDF Result Preview & Download Modal */}
      <PdfResultModal
        result={result}
        onClose={() => setResult(null)}
        onReset={handleClearAll}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
