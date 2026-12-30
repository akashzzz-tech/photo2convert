import { useState } from 'react';
import { Loader2, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import PdfUploadBox from '../components/tools/PdfUploadBox';
import ToolResultCard from '../components/tools/ToolResultCard';
import Toast from '../components/common/Toast';
import { formatBytes, validatePdfFile } from '../utils/fileHelpers';
import { protectPdfFile } from '../utils/pdfTools';

export default function ProtectPdfPage() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

  const handleProtect = async () => {
    if (!file) return;
    if (!password.trim()) {
      return showToast('Please enter a password.', 'error');
    }
    if (password !== confirmPassword) {
      return showToast('Passwords do not match.', 'error');
    }
    setLoading(true);
    try {
      const res = await protectPdfFile(file, password, (percent, message) =>
        setProgress({ percent, message })
      );
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult(res);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      showToast(err.message || 'Failed to protect PDF.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Protect PDF with Password — Free Browser Encryption"
        description="Add password protection to your PDF files locally in your browser. Zero uploads."
        canonicalPath="/protect-pdf"
      />
      <ToolPageHeader
        badge="Protect PDF"
        icon={Lock}
        title="Add Password Protection to PDF"
        subtitle="Encrypt sensitive PDFs with a password before sharing. Need to remove one? Try Unlock PDF."
      />

      <div className="mb-4 text-center">
        <Link
          to="/unlock-pdf"
          className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          Already have a password-protected PDF? Go to Unlock PDF &rarr;
        </Link>
      </div>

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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Set Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter strong password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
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
              onClick={handleProtect}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              Encrypt &amp; Download PDF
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
