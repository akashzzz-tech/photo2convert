import { Link } from 'react-router-dom';
import {
  Check,
  FileImage,
  FileText,
  Layers,
  Lock,
  Minimize2,
  RotateCw,
  ScanLine,
  Scissors,
  ShieldCheck,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PrivacyBanner from '../components/common/PrivacyBanner';
import Photo2PdfConverter from '../components/converter/Photo2PdfConverter';

const TOOL_CARDS = [
  {
    title: 'JPG to PDF',
    desc: 'Convert JPG and JPEG photos into crisp PDF documents.',
    path: '/jpg-to-pdf',
    icon: FileImage,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'PNG to PDF',
    desc: 'Turn PNG images and screenshots into clean PDFs.',
    path: '/png-to-pdf',
    icon: FileImage,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Document Maker',
    desc: 'Scan receipts, notes & IDs with B&W document enhancement.',
    path: '/document-maker',
    icon: ScanLine,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    title: 'Compress Image',
    desc: 'Reduce photo file size (KB/MB) before sharing or uploading.',
    path: '/compress-image',
    icon: Sparkles,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Merge PDF',
    desc: 'Combine multiple PDFs into one ordered document.',
    path: '/merge-pdf',
    icon: Layers,
    color: 'from-blue-600 to-purple-600',
  },
  {
    title: 'Split PDF',
    desc: 'Extract specific pages or split every page into separate PDFs.',
    path: '/split-pdf',
    icon: Scissors,
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Compress PDF',
    desc: 'Shrink PDF file size while keeping text and images readable.',
    path: '/compress-pdf',
    icon: Minimize2,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    title: 'PDF to Image',
    desc: 'Export PDF pages into high-resolution JPG, PNG, or WEBP.',
    path: '/pdf-to-image',
    icon: FileText,
    color: 'from-violet-500 to-purple-600',
  },
  {
    title: 'Rotate PDF',
    desc: 'Rotate individual or all PDF pages 90°, 180°, or 270°.',
    path: '/rotate-pdf',
    icon: RotateCw,
    color: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Protect PDF',
    desc: 'Encrypt your PDF with a strong password right in your browser.',
    path: '/protect-pdf',
    icon: Lock,
    color: 'from-rose-500 to-pink-600',
  },
  {
    title: 'Unlock PDF',
    desc: 'Remove password protection using your authorized password.',
    path: '/unlock-pdf',
    icon: Unlock,
    color: 'from-amber-500 to-orange-600',
  },
];

export default function HomePage() {
  return (
    <>
      <SEO
        title="Free Online Photo to PDF Converter & PDF Toolkit"
        description="Convert JPG, PNG, and WEBP photos to PDF instantly in your browser. Edit, crop, rotate, compress, merge, split, and protect PDFs 100% privately with no login."
        canonicalPath="/"
      />

      {/* Hero + Core Converter */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white pb-14 pt-10 dark:from-[#0F172A] dark:via-[#0B1120] dark:to-[#0B1120]">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/15 to-purple-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <div className="mb-4 flex justify-center">
              <PrivacyBanner compact />
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Convert Photos to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PDF Instantly
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
              Turn JPG, PNG, and WEBP photos into polished PDFs in seconds. Crop, rotate, adjust
              brightness, customize page layout, and download free &mdash; no sign-up required.
            </p>
          </div>

          <Photo2PdfConverter />

          <div className="mt-8">
            <PrivacyBanner />
          </div>
        </div>
      </section>

      {/* All Tools Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            Complete PDF &amp; Photo Toolkit
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Everything you need to create, edit, compress, merge, and secure documents in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.path}
                to={tool.path}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/70"
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} text-white shadow-sm`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {tool.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tool.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why Photo2PDF */}
      <section className="border-t border-slate-200 bg-slate-50/80 py-16 dark:border-slate-800/80 dark:bg-[#080D1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <Zap className="mb-3 h-7 w-7 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Instant Browser Speed
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                No waiting in server upload queues. Your device converts photos and PDFs locally in
                milliseconds.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <ShieldCheck className="mb-3 h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Zero-Upload Privacy
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Personal IDs, receipts, and family photos never leave your computer or phone.
                Temporary memory clears automatically.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <Check className="mb-3 h-7 w-7 text-purple-600 dark:text-purple-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Free Without Registration
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                No watermarks forced on your files, no daily limits, and no account required.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
