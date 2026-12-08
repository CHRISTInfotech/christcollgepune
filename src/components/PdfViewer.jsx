import PdfFlipBook from './PdfFlipBook';

export default function PdfViewer({ fileUrl, title }) {
  return <PdfFlipBook fileUrl={fileUrl} title={title} defaultMode="flip" />;
}
