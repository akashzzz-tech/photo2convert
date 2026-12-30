import { FileImage } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import Photo2PdfConverter from '../components/converter/Photo2PdfConverter';

export default function PngToPdfPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="PNG to PDF Converter — Free & Private"
        description="Convert PNG images and screenshots into crisp PDFs with custom page size, background color, and margins."
        canonicalPath="/png-to-pdf"
      />
      <ToolPageHeader
        badge="PNG to PDF"
        icon={FileImage}
        title="PNG to PDF Converter"
        subtitle="Convert PNG screenshots, graphics, and scans to PDF with custom background colors and margins."
        gradient="from-purple-600 to-blue-600"
      />
      <Photo2PdfConverter
        accept=".png,image/png"
        allowedExtensions={['.png']}
        formatLabel="PNG"
      />
    </div>
  );
}
