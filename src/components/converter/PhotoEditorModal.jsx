import { useState } from 'react';
import {
  Check,
  Crop,
  RotateCcw,
  RotateCw,
  ScanLine,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';

export default function PhotoEditorModal({ photo, onClose, onSave }) {
  const [rotation, setRotation] = useState(photo.rotation || 0);
  const [brightness, setBrightness] = useState(photo.brightness || 0);
  const [contrast, setContrast] = useState(photo.contrast || 0);
  const [filter, setFilter] = useState(photo.filter || 'none');
  const [crop, setCrop] = useState(
    photo.crop || { x: 0, y: 0, width: 100, height: 100 }
  );
  const [resizeWidth, setResizeWidth] = useState(
    photo.resizeWidth || photo.width || 1200
  );
  const [resizeHeight, setResizeHeight] = useState(
    photo.resizeHeight || photo.height || 1600
  );
  const [lockAspect, setLockAspect] = useState(true);

  const aspectRatio = (photo.width || 1) / (photo.height || 1);

  const handleWidthChange = (val) => {
    const w = Math.max(16, Number(val) || 16);
    setResizeWidth(w);
    if (lockAspect) {
      setResizeHeight(Math.max(16, Math.round(w / aspectRatio)));
    }
  };

  const handleHeightChange = (val) => {
    const h = Math.max(16, Number(val) || 16);
    setResizeHeight(h);
    if (lockAspect) {
      setResizeWidth(Math.max(16, Math.round(h * aspectRatio)));
    }
  };

  const applyCropPreset = (preset) => {
    if (preset === 'full') {
      setCrop({ x: 0, y: 0, width: 100, height: 100 });
    } else if (preset === 'center-90') {
      setCrop({ x: 5, y: 5, width: 90, height: 90 });
    } else if (preset === 'center-80') {
      setCrop({ x: 10, y: 10, width: 80, height: 80 });
    } else if (preset === 'square') {
      const size = Math.min(85, 85);
      setCrop({ x: (100 - size) / 2, y: (100 - size) / 2, width: size, height: size });
    }
  };

  const handleReset = () => {
    setRotation(0);
    setBrightness(0);
    setContrast(0);
    setFilter('none');
    setCrop({ x: 0, y: 0, width: 100, height: 100 });
    setResizeWidth(photo.width);
    setResizeHeight(photo.height);
  };

  const handleSave = () => {
    const changedResize =
      resizeWidth !== photo.width || resizeHeight !== photo.height;
    onSave(photo.id, {
      rotation,
      brightness,
      contrast,
      filter,
      crop,
      resizeWidth: changedResize ? resizeWidth : null,
      resizeHeight: changedResize ? resizeHeight : null,
      isEdited:
        rotation !== 0 ||
        brightness !== 0 ||
        contrast !== 0 ||
        filter !== 'none' ||
        crop.x !== 0 ||
        crop.y !== 0 ||
        crop.width !== 100 ||
        crop.height !== 100 ||
        changedResize,
    });
    onClose();
  };

  const previewFilter = `brightness(${100 + brightness}%) contrast(${100 + contrast}%) ${
    filter === 'grayscale'
      ? 'grayscale(100%)'
      : filter === 'document'
      ? 'grayscale(100%) brightness(115%) contrast(145%)'
      : filter === 'magic'
      ? 'brightness(108%) contrast(125%) saturate(120%)'
      : ''
  }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Photo"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Edit Photo
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-md">
              {photo.name} ({photo.width}&times;{photo.height}px)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Preview Canvas Area */}
          <div className="relative flex min-h-[280px] items-center justify-center bg-slate-100 p-6 md:col-span-7 dark:bg-slate-950">
            <div className="relative inline-block max-h-[380px] max-w-full overflow-hidden rounded-xl shadow-md">
              <img
                src={photo.originalUrl}
                alt={photo.name}
                style={{
                  filter: previewFilter,
                  transform: `rotate(${rotation}deg)`,
                }}
                className="max-h-[360px] max-w-full object-contain transition-all duration-150"
              />
              {/* Visual Crop Overlay */}
              {(crop.x > 0 || crop.y > 0 || crop.width < 100 || crop.height < 100) && (
                <div
                  className="pointer-events-none absolute border-2 border-blue-500 bg-blue-500/10 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]"
                  style={{
                    left: `${crop.x}%`,
                    top: `${crop.y}%`,
                    width: `${crop.width}%`,
                    height: `${crop.height}%`,
                  }}
                />
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-5 border-t border-slate-200 p-5 md:col-span-5 md:border-l md:border-t-0 dark:border-slate-800">
            {/* Rotate */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <RotateCw className="h-3.5 w-3.5" /> Rotation
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r - 90 + 360) % 360)}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -90&deg; Left
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +90&deg; Right
                </button>
              </div>
            </div>

            {/* Crop */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Crop className="h-3.5 w-3.5" /> Crop (%)
              </span>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {[
                  { id: 'full', label: 'Original' },
                  { id: 'center-90', label: 'Trim 5%' },
                  { id: 'center-80', label: 'Trim 10%' },
                  { id: 'square', label: 'Center Crop' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyCropPreset(p.id)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="block">
                  <span className="text-slate-500">Left ({crop.x}%)</span>
                  <input
                    type="range"
                    min="0"
                    max="45"
                    value={crop.x}
                    onChange={(e) => {
                      const x = Number(e.target.value);
                      setCrop((c) => ({ ...c, x, width: Math.min(c.width, 100 - x) }));
                    }}
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Top ({crop.y}%)</span>
                  <input
                    type="range"
                    min="0"
                    max="45"
                    value={crop.y}
                    onChange={(e) => {
                      const y = Number(e.target.value);
                      setCrop((c) => ({ ...c, y, height: Math.min(c.height, 100 - y) }));
                    }}
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Width ({crop.width}%)</span>
                  <input
                    type="range"
                    min="10"
                    max={100 - crop.x}
                    value={crop.width}
                    onChange={(e) =>
                      setCrop((c) => ({ ...c, width: Number(e.target.value) }))
                    }
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Height ({crop.height}%)</span>
                  <input
                    type="range"
                    min="10"
                    max={100 - crop.y}
                    value={crop.height}
                    onChange={(e) =>
                      setCrop((c) => ({ ...c, height: Number(e.target.value) }))
                    }
                    className="w-full accent-blue-600"
                  />
                </label>
              </div>
            </div>

            {/* Brightness & Contrast */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Sliders className="h-3.5 w-3.5" /> Brightness &amp; Contrast
              </span>
              <div className="space-y-2 text-xs">
                <label className="block">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Brightness</span>
                    <span>{brightness > 0 ? `+${brightness}` : brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Contrast</span>
                    <span>{contrast > 0 ? `+${contrast}` : contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="60"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-purple-600"
                  />
                </label>
              </div>
            </div>

            {/* Document / Color Filters */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <ScanLine className="h-3.5 w-3.5" /> Preset Filter
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'none', label: 'Original' },
                  { id: 'magic', label: 'Magic Enhance', icon: Sparkles },
                  { id: 'document', label: 'Document B&W', icon: ScanLine },
                  { id: 'grayscale', label: 'Grayscale' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      filter === f.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resize */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Resize (px)
                </span>
                <label className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={lockAspect}
                    onChange={(e) => setLockAspect(e.target.checked)}
                    className="rounded accent-blue-600"
                  />
                  Lock ratio
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="16"
                  value={resizeWidth}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  aria-label="Width in pixels"
                />
                <input
                  type="number"
                  min="16"
                  value={resizeHeight}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  aria-label="Height in pixels"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
            >
              <Check className="h-4 w-4" />
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
