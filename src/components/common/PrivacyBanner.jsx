import { ShieldCheck, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyBanner({ compact = false }) {
  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/50 dark:text-emerald-300">
        <Lock className="h-3.5 w-3.5 shrink-0" />
        <span>100% Private — Files stay in your browser &amp; are never uploaded</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-teal-50/60 to-blue-50/60 p-4 dark:border-emerald-800/40 dark:from-emerald-950/40 dark:via-slate-900 dark:to-blue-950/40">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Your Privacy is Guaranteed
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              All photo editing and PDF conversions run locally in your browser. Nothing is uploaded
              to any server, nothing is stored, and temporary memory is cleared automatically.
            </p>
          </div>
        </div>
        <Link
          to="/privacy-policy"
          className="shrink-0 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          Read Privacy Policy &rarr;
        </Link>
      </div>
    </div>
  );
}
