import { FileText, Lock, Palette, Settings2, Stamp } from 'lucide-react';

export default function PdfSettingsPanel({ settings, onChange }) {
  const update = (key, value) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <Settings2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          PDF Settings &amp; Customization
        </h3>
      </div>

      {/* Custom Filename */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <FileText className="h-3.5 w-3.5 text-blue-500" />
          Output Filename
        </label>
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">
          <input
            type="text"
            value={settings.filename}
            onChange={(e) => update('filename', e.target.value)}
            placeholder="photo2pdf-document"
            className="w-full bg-transparent text-sm text-slate-900 outline-none dark:text-white"
          />
          <span className="text-xs font-semibold text-slate-400">.pdf</span>
        </div>
      </div>

      {/* Output Mode */}
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Conversion Mode
        </span>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'combined', label: 'One Combined PDF' },
            { id: 'separate', label: 'Separate PDFs' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => update('outputMode', mode.id)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                settings.outputMode === mode.id
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Page Size & Orientation */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Page Size
          </label>
          <select
            value={settings.pageSize}
            onChange={(e) => update('pageSize', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="a4">A4 (210 &times; 297 mm)</option>
            <option value="letter">US Letter (8.5 &times; 11 in)</option>
            <option value="a3">A3 (297 &times; 420 mm)</option>
            <option value="fit">Fit to Image Size</option>
            <option value="custom">Custom (mm)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Orientation
          </label>
          <select
            value={settings.orientation}
            disabled={settings.pageSize === 'fit'}
            onChange={(e) => update('orientation', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
            <option value="auto">Auto (Match Photo)</option>
          </select>
        </div>
      </div>

      {/* Custom Dimensions */}
      {settings.pageSize === 'custom' && (
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/50">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Width (mm)
            </label>
            <input
              type="number"
              min="40"
              max="1000"
              value={settings.customWidth}
              onChange={(e) => update('customWidth', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Height (mm)
            </label>
            <input
              type="number"
              min="40"
              max="1000"
              value={settings.customHeight}
              onChange={(e) => update('customHeight', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        </div>
      )}

      {/* Margin & Fit Mode */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Page Margins
          </label>
          <select
            value={settings.margin}
            onChange={(e) => update('margin', Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value={0}>No Margin (0 mm)</option>
            <option value={6}>Small (6 mm)</option>
            <option value={12}>Medium (12 mm)</option>
            <option value={20}>Large (20 mm)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Image Fit
          </label>
          <select
            value={settings.fitMode}
            onChange={(e) => update('fitMode', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="contain">Fit to Page (Preserve Ratio)</option>
            <option value="cover">Fill Page (Crop Edges)</option>
            <option value="stretch">Stretch to Fill</option>
          </select>
        </div>
      </div>

      {/* Layout & Quality */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Photos per Page
          </label>
          <select
            value={settings.layout}
            disabled={settings.outputMode === 'separate'}
            onChange={(e) => update('layout', Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value={1}>1 Photo / Page</option>
            <option value={2}>2 Photos / Page</option>
            <option value={4}>4 Photos (2&times;2 Grid)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Image Quality
          </label>
          <select
            value={settings.quality}
            onChange={(e) => update('quality', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="high">High (Original Quality)</option>
            <option value="medium">Balanced (Recommended)</option>
            <option value="compressed">Compressed (Smaller PDF)</option>
          </select>
        </div>
      </div>

      {/* Background Color & Page Numbers */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-purple-500" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Page Background
          </span>
          <input
            type="color"
            value={settings.backgroundColor}
            onChange={(e) => update('backgroundColor', e.target.value)}
            aria-label="Choose PDF page background color"
            className="h-7 w-9 cursor-pointer rounded-md border border-slate-200 bg-transparent p-0.5 dark:border-slate-700"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={settings.pageNumbers}
            onChange={(e) => update('pageNumbers', e.target.checked)}
            className="h-4 w-4 rounded accent-blue-600"
          />
          Page Numbers
        </label>
      </div>

      {/* Watermark & Password */}
      <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Stamp className="h-3.5 w-3.5 text-purple-500" />
            Optional Watermark
          </label>
          <input
            type="text"
            value={settings.watermark}
            onChange={(e) => update('watermark', e.target.value)}
            placeholder="e.g. CONFIDENTIAL or Draft"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Lock className="h-3.5 w-3.5 text-emerald-500" />
            Optional Password Protection
          </label>
          <input
            type="password"
            value={settings.password}
            onChange={(e) => update('password', e.target.value)}
            placeholder="Leave empty for no password"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
          />
        </div>
      </div>
    </div>
  );
}
