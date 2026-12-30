import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  FileImage,
  FileText,
  Layers,
  Lock,
  Menu,
  Minimize2,
  RotateCw,
  ScanLine,
  Scissors,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const ALL_TOOLS = [
  { name: 'Photo to PDF', path: '/image-to-pdf', icon: FileImage, desc: 'JPG, PNG, WEBP to PDF' },
  { name: 'JPG to PDF', path: '/jpg-to-pdf', icon: FileImage, desc: 'Convert JPG & JPEG photos' },
  { name: 'PNG to PDF', path: '/png-to-pdf', icon: FileImage, desc: 'Convert PNG with transparency' },
  { name: 'Document Maker', path: '/document-maker', icon: ScanLine, desc: 'Scan & enhance documents' },
  { name: 'Compress Image', path: '/compress-image', icon: Sparkles, desc: 'Reduce photo file size' },
  { name: 'Merge PDF', path: '/merge-pdf', icon: Layers, desc: 'Combine multiple PDFs' },
  { name: 'Split PDF', path: '/split-pdf', icon: Scissors, desc: 'Extract pages or split all' },
  { name: 'Compress PDF', path: '/compress-pdf', icon: Minimize2, desc: 'Shrink PDF file size' },
  { name: 'PDF to Image', path: '/pdf-to-image', icon: FileText, desc: 'Export pages as JPG/PNG' },
  { name: 'Rotate PDF', path: '/rotate-pdf', icon: RotateCw, desc: 'Fix page orientation' },
  { name: 'Protect PDF', path: '/protect-pdf', icon: Lock, desc: 'Add password encryption' },
  { name: 'Unlock PDF', path: '/unlock-pdf', icon: Unlock, desc: 'Remove PDF password' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#0B1120]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-600/20 transition-transform group-hover:scale-105">
            <FileImage className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Photo<span className="text-blue-600 dark:text-blue-400">2</span>
            <span className="text-purple-600 dark:text-purple-400">PDF</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <NavLink to="/image-to-pdf" className={navLinkClass}>
            Image to PDF
          </NavLink>
          <NavLink to="/jpg-to-pdf" className={navLinkClass}>
            JPG to PDF
          </NavLink>
          <NavLink to="/png-to-pdf" className={navLinkClass}>
            PNG to PDF
          </NavLink>
          <NavLink to="/merge-pdf" className={navLinkClass}>
            Merge PDF
          </NavLink>
          <NavLink to="/compress-pdf" className={navLinkClass}>
            Compress PDF
          </NavLink>

          {/* All Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setToolsOpen((o) => !o)}
              aria-expanded={toolsOpen}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              All Tools
              <ChevronDown
                className={`h-4 w-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {toolsOpen && (
              <div className="absolute right-0 top-full pt-2 w-[540px]">
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700/80 dark:bg-slate-900">
                  {ALL_TOOLS.map((tool) => {
                    const Icon = tool.icon;
                    const active = location.pathname === tool.path;
                    return (
                      <Link
                        key={tool.path}
                        to={tool.path}
                        onClick={() => setToolsOpen(false)}
                        className={`flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                          active
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600/10 to-purple-600/10 text-blue-600 dark:text-blue-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {tool.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {tool.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            to="/image-to-pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:opacity-95 hover:shadow-md"
          >
            Convert Free
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0B1120]">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {ALL_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.path}
                  to={tool.path}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>{tool.name}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <Link to="/about" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
            <Link to="/privacy-policy" onClick={() => setMobileOpen(false)}>
              Privacy Policy
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
