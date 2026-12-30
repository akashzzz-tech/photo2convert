import { FileImage } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import Photo2PdfConverter from '../components/converter/Photo2PdfConverter';

export default function ImageToPdfPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Image to PDF Converter — JPG, PNG, WEBP to PDF"
        description="Convert any image (JPG, JPEG, PNG, WEBP) to PDF online for free. Crop, rotate, reorder, customize margins, and download instantly."
        canonicalPath="/image-to-pdf"
      />
      <ToolPageHeader
        badge="Image to PDF"
        icon={FileImage}
        title="Image to PDF Converter"
        subtitle="Combine JPG, JPEG, PNG, and WEBP images into a single PDF or separate PDFs with full layout control."
      />
      <Photo2PdfConverter />
    </div>
  );
}
