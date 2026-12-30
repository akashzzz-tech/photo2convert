import { useState } from 'react';
import { Loader2, Unlock } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { unlockPdfFile } from '../utils/pdfTools';

export default function UnlockPdfPage() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState('');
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

  const handleUnlock = async () => {
    if (!file) return;
    if (!password) {
      return showToast('Please enter the PDF password.', 'error');
    }
    setLoading(true);
    try {
      const res = await unlockPdfFile(file, password, (percent, message) =>
        setProgress({ percent, message })
      );
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
      setPassword('');
    } catch (err) {
      showToast(err.message || 'Could not unlock PDF.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Unlock PDF — Remove PDF Password with Authorized Password"
        description="Remove password protection from your PDF using your authorized password, locally in your browser."
        canonicalPath="/unlock-pdf"
      />
      <ToolPageHeader
        badge="Unlock PDF"
        icon={Unlock}
        title="Remove PDF Password"
        subtitle="Provide the current PDF password to create an unlocked copy right in your browser."
      />

      <div className="space-y-6">
        {!file && <PdfUploadBox onFilesSelected={handleSelect} />}

        {file && !result && (
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{file.name}</h3>
                <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Change file
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Current PDF Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the PDF password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            {loading && (
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {progress.message} ({progress.percent}%)
              </p>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleUnlock}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Unlock className="h-4 w-4" />}
              Unlock PDF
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
