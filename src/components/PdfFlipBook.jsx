import { useCallback, useState } from 'react';
import { BookIcon, DocumentTextIcon, DownloadIcon, ExpandIcon, ShareIcon } from './icons';
import { documentSlug, openPdfFlipbook } from '../utils/pdffolio';

export default function PdfFlipBook({ fileUrl, title, defaultMode = 'flip' }) {
  const [copied, setCopied] = useState(false);

  const handleOpen = useCallback(
    (e, flip) => {
      e.preventDefault();
      openPdfFlipbook({ pdf: fileUrl, title, flip }, e.currentTarget);
    },
    [fileUrl, title]
  );

  const handleShare = useCallback(async () => {
    const slug = documentSlug(fileUrl);
    const url = new URL(window.location.href);
    url.hash = slug ? `read=${slug}` : '';
    const shareUrl = url.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch {
        /* user dismissed share sheet */
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(fileUrl, '_blank', 'noopener,noreferrer');
    }
  }, [fileUrl, title]);

  const primaryFlip = defaultMode !== 'scroll';

  return (
    <div className="overflow-hidden rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface shadow-cc-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cc-gray-200 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cc-primary/10 text-cc-primary">
            <BookIcon width={18} height={18} />
          </span>
          <p className="font-semibold text-cc-text-heading">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-cc-pill border border-cc-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary"
          >
            <ShareIcon width={16} height={16} />
            {copied ? 'Link copied' : 'Share'}
          </button>
          <a
            href={fileUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-cc-pill border border-cc-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-cc-text-body transition-colors hover:border-cc-primary hover:text-cc-primary"
          >
            <DownloadIcon width={16} height={16} />
            Download
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-cc-bg-card via-cc-bg-surface to-cc-primary-pale/35 px-6 py-12 text-center sm:py-16">
        <div className="relative flex h-24 w-20 items-center justify-center rounded-r-xl rounded-l-sm border-l-4 border-cc-gold bg-gradient-to-br from-cc-primary to-cc-primary-deeper text-white shadow-cc">
          <BookIcon width={34} height={34} className="text-cc-gold" />
        </div>

        <h3 className="mt-6 text-xl font-bold text-cc-text-heading">{title}</h3>
        <p className="mt-2 max-w-md text-sm text-cc-text-muted-light">
          Open this document in the interactive two-page flipbook reader with search, zoom, thumbnails, print and fullscreen support.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={fileUrl}
            data-pdffolio-pdf={fileUrl}
            data-pdffolio-title={title}
            data-pdffolio-flip=""
            onClick={(e) => handleOpen(e, primaryFlip)}
            className="inline-flex items-center gap-2 rounded-cc-pill bg-cc-primary px-6 py-3 text-sm font-semibold text-white shadow-cc-sm transition-colors hover:bg-cc-primary-dark"
          >
            <ExpandIcon width={16} height={16} />
            {primaryFlip ? 'Open Flipbook' : 'Open PDF Reader'}
          </a>
          <a
            href={fileUrl}
            data-pdffolio-pdf={fileUrl}
            data-pdffolio-title={title}
            data-pdffolio-scroll=""
            onClick={(e) => handleOpen(e, !primaryFlip)}
            className="inline-flex items-center gap-2 rounded-cc-pill border border-cc-gray-300 bg-white px-5 py-3 text-sm font-semibold text-cc-text-heading transition-colors hover:border-cc-primary hover:text-cc-primary"
          >
            <DocumentTextIcon width={16} height={16} />
            {primaryFlip ? 'Scroll Reader' : 'Open Flipbook'}
          </a>
        </div>
      </div>
    </div>
  );
}
