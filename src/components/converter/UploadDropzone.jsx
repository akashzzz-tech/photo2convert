import { useRef, useState } from 'react';
import { ImagePlus, Smartphone, UploadCloud } from 'lucide-react';

export default function UploadDropzone({
  onFilesSelected,
  accept = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
  formatLabel = 'JPG, JPEG, PNG, WEBP',
  compact = false,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e) => {
    if (e.target.files?.length) {
      onFilesSelected(Array.from(e.target.files));
      e.target.value = '';
    }
  };

  if (compact) {
    return (
      <>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/70 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100/80 dark:border-blue-500/60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-900/50"
        >
          <ImagePlus className="h-4 w-4" />
          Add More Photos
        </button>
      </>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      aria-label="Upload photos by clicking or dragging and dropping"
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-200 sm:p-12 ${
        isDragging
          ? 'scale-[1.01] border-blue-500 bg-blue-50/90 shadow-lg shadow-blue-500/10 dark:border-blue-400 dark:bg-blue-950/40'
          : 'border-slate-300 bg-gradient-to-b from-slate-50/90 to-white hover:border-blue-400 hover:bg-blue-50/30 dark:border-slate-700 dark:from-slate-900/80 dark:to-slate-900/40 dark:hover:border-blue-500/70'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 transition-transform duration-200 group-hover:scale-110 animate-float-slow">
        <UploadCloud className="h-8 w-8" />
      </div>

      <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
        Drop your photos here
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
        Drag &amp; drop multiple images or tap to select from your computer or mobile gallery.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition group-hover:shadow-lg">
          <ImagePlus className="h-4 w-4" />
          Select Photos
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <Smartphone className="h-3.5 w-3.5 text-purple-500" />
          Supports {formatLabel}
        </span>
      </div>
    </div>
  );
}
