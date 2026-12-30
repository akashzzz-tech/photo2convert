import { ShieldCheck } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <SEO
        title="Privacy Policy"
        description="Photo2PDF processes all images and PDFs locally in your browser. We never upload, store, or access your personal files."
        canonicalPath="/privacy-policy"
      />

      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Last updated: December 2026
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              1. Local Browser Processing (Zero Server Uploads)
            </h2>
            <p className="mt-1">
              Photo2PDF operates 100% client-side inside your web browser. When you select,
              drag-and-drop, edit, or convert photos and PDFs, all image rendering and PDF
              generation happen strictly in your device&apos;s local memory. Your files are never
              transmitted to our servers or any third-party cloud storage.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. No File Storage &amp; Automatic Cleanup
            </h2>
            <p className="mt-1">
              We do not store, log, or retain copies of your uploaded images or generated PDFs.
              Temporary browser object URLs created for previews are automatically revoked when you
              clear your workspace, reset the converter, or close the tab.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              3. No Registration or Personal Data Collection
            </h2>
            <p className="mt-1">
              You can use every tool on Photo2PDF without creating an account, signing in, or
              providing an email address. We only store your light/dark theme preference locally in{' '}
              <code>localStorage</code> so the interface remembers your choice.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              4. Contact
            </h2>
            <p className="mt-1">
              If you have any questions about this Privacy Policy, please reach out via our Contact
              Us page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
