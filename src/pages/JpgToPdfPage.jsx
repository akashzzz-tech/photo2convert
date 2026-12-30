import { FileImage } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import Photo2PdfConverter from '../components/converter/Photo2PdfConverter';

export default function JpgToPdfPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="JPG to PDF Converter — Free & Private"
        description="Convert JPG and JPEG photos to PDF online in seconds. Arrange order, adjust margins, compress size, and download free."
        canonicalPath="/jpg-to-pdf"
      />
      <ToolPageHeader
        badge="JPG / JPEG to PDF"
        icon={FileImage}
        title="JPG to PDF Converter"
        subtitle="Turn your JPG and JPEG photos into high-quality, print-ready PDF documents directly in your browser."
      />
      <Photo2PdfConverter
        accept=".jpg,.jpeg,image/jpeg"
        allowedExtensions={['.jpg', '.jpeg']}
        formatLabel="JPG, JPEG"
      />
    </div>
  );
}
