import { ScanLine } from 'lucide-react';
import SEO from '../components/common/SEO';
import ToolPageHeader from '../components/common/ToolPageHeader';
import Photo2PdfConverter from '../components/converter/Photo2PdfConverter';

export default function DocumentMakerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SEO
        title="Document Maker — Scan & Enhance Photos to PDF"
        description="Turn phone photos of receipts, notes, contracts, and IDs into crisp black-and-white or enhanced PDF documents."
        canonicalPath="/document-maker"
      />
      <ToolPageHeader
        badge="Document Scanner Mode"
        icon={ScanLine}
        title="Document Maker & Scan Enhancer"
        subtitle="Uploaded photos automatically receive crisp B&W document contrast. Click any page to fine-tune crop, brightness, or switch to Magic Color."
        gradient="from-indigo-600 to-blue-600"
      />
      <Photo2PdfConverter defaultFilter="document" />
    </div>
  );
}
