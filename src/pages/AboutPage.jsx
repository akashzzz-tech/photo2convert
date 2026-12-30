import { FileImage, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <SEO
        title="About Us"
        description="Learn about Photo2PDF — a fast, private, browser-based Photo to PDF converter and PDF toolkit built for everyone."
        canonicalPath="/about"
      />

      <div className="space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <FileImage className="h-3.5 w-3.5" />
            About Photo2PDF
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            Simple, Private Document Tools for Everyone
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Photo2PDF was built with a straightforward mission: converting photos to PDF and
            working with PDF documents shouldn&apos;t require creating an account, paying a
            subscription, or uploading sensitive personal files to unknown remote servers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Zap className="mb-3 h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h2 className="font-bold text-slate-900 dark:text-white">100% Client-Side</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Powered by HTML5 Canvas, jsPDF, pdf-lib, and PDF.js right inside your browser.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <ShieldCheck className="mb-3 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-bold text-slate-900 dark:text-white">Privacy-First</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Your photos, IDs, and documents never leave your device. Zero server storage.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Sparkles className="mb-3 h-6 w-6 text-purple-600 dark:text-purple-400" />
            <h2 className="font-bold text-slate-900 dark:text-white">Always Free</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              No login walls, no forced watermarks, and full mobile &amp; desktop support.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
          <h2 className="font-display text-2xl font-bold">Ready to convert your photos?</h2>
          <p className="mt-2 text-sm text-blue-100">
            Start converting JPG, PNG, and WEBP images into clean PDFs in seconds.
          </p>
          <Link
            to="/image-to-pdf"
            className="mt-5 inline-flex rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50"
          >
            Open Photo to PDF Converter
          </Link>
        </div>
      </div>
    </div>
  );
}
