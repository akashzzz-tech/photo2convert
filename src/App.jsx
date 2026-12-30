import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import ImageToPdfPage from './pages/ImageToPdfPage';
import JpgToPdfPage from './pages/JpgToPdfPage';
import PngToPdfPage from './pages/PngToPdfPage';
import DocumentMakerPage from './pages/DocumentMakerPage';
import CompressImagePage from './pages/CompressImagePage';
import MergePdfPage from './pages/MergePdfPage';
import SplitPdfPage from './pages/SplitPdfPage';
import CompressPdfPage from './pages/CompressPdfPage';
import PdfToImagePage from './pages/PdfToImagePage';
import RotatePdfPage from './pages/RotatePdfPage';
import ProtectPdfPage from './pages/ProtectPdfPage';
import UnlockPdfPage from './pages/UnlockPdfPage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-[#0B1120] dark:text-slate-100">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/image-to-pdf" element={<ImageToPdfPage />} />
              <Route path="/jpg-to-pdf" element={<JpgToPdfPage />} />
              <Route path="/png-to-pdf" element={<PngToPdfPage />} />
              <Route path="/document-maker" element={<DocumentMakerPage />} />
              <Route path="/compress-image" element={<CompressImagePage />} />
              <Route path="/merge-pdf" element={<MergePdfPage />} />
              <Route path="/split-pdf" element={<SplitPdfPage />} />
              <Route path="/compress-pdf" element={<CompressPdfPage />} />
              <Route path="/pdf-to-image" element={<PdfToImagePage />} />
              <Route path="/rotate-pdf" element={<RotatePdfPage />} />
              <Route path="/protect-pdf" element={<ProtectPdfPage />} />
              <Route path="/unlock-pdf" element={<UnlockPdfPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
