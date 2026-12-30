import { FileImage, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#070B14]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <FileImage className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                Photo2PDF
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Fast, free, and private Photo to PDF converter &amp; PDF toolkit. Every file is
              processed directly in your browser.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Zero server uploads</span>
            </div>
          </div>

          {/* Photo Converters */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Photo &amp; Document Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/image-to-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Image to PDF
                </Link>
              </li>
              <li>
                <Link to="/jpg-to-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  JPG to PDF
                </Link>
              </li>
              <li>
                <Link to="/png-to-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  PNG to PDF
                </Link>
              </li>
              <li>
                <Link to="/document-maker" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Document Maker
                </Link>
              </li>
              <li>
                <Link to="/compress-image" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Compress Image
                </Link>
              </li>
            </ul>
          </div>

          {/* PDF Tools */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">PDF Toolkit</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/merge-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Merge PDF
                </Link>
              </li>
              <li>
                <Link to="/split-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Split PDF
                </Link>
              </li>
              <li>
                <Link to="/compress-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Compress PDF
                </Link>
              </li>
              <li>
                <Link to="/pdf-to-image" className="hover:text-blue-600 dark:hover:text-blue-400">
                  PDF to Image
                </Link>
              </li>
              <li>
                <Link to="/rotate-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Rotate PDF
                </Link>
              </li>
              <li>
                <Link to="/protect-pdf" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Protect &amp; Unlock PDF
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>&copy; {year} Photo2PDF. Built for fast, private, client-side PDF workflows.</p>
          <p>No login required &bull; Free forever</p>
        </div>
      </div>
    </footer>
  );
}
