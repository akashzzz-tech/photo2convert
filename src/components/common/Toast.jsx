import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const styles = {
    error:
      'border-red-200 bg-red-50 text-red-900 dark:border-red-800/60 dark:bg-red-950/90 dark:text-red-100',
    success:
      'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/90 dark:text-emerald-100',
    info:
      'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800/60 dark:bg-blue-950/90 dark:text-blue-100',
  };

  const icons = {
    error: <AlertCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />,
    success: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />,
    info: <Info className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />,
  };

  const type = toast.type || 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm animate-fade-in-up"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-md ${styles[type]}`}
      >
        {icons[type]}
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-2 rounded-lg p-0.5 opacity-70 transition hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
