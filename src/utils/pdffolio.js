let viewerPromise = null;
let installed = false;
let lastOpenedHashKey = '';

function cleanupPrerenderedDom() {
  if (typeof document === 'undefined' || window.__pdffolioReady) return;
  const staleDialog = document.getElementById('pdffolio-vb');
  if (staleDialog) {
    const prev = staleDialog.previousElementSibling;
    if (prev && prev.tagName === 'DIV' && prev.style.display === 'contents' && prev.querySelector('svg')) {
      prev.remove();
    }
    staleDialog.remove();
  }
}

export function ensurePdffolio() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('pdffolio requires a browser environment'));
  }
  if (window.__pdffolio && window.__pdffolio.api >= 1) {
    return Promise.resolve(window.__pdffolio);
  }
  if (viewerPromise) return viewerPromise;

  cleanupPrerenderedDom();

  viewerPromise = Promise.all([
    import('pdffolio/viewer.css'),
    import('pdffolio'),
  ])
    .then(() => {
      if (window.__pdffolio && window.__pdffolio.api >= 1) {
        return window.__pdffolio;
      }
      return new Promise((resolve, reject) => {
        const timeout = window.setTimeout(() => reject(new Error('pdffolio ready timeout')), 5000);
        window.addEventListener(
          'pdffolio:ready',
          () => {
            window.clearTimeout(timeout);
            resolve(window.__pdffolio);
          },
          { once: true }
        );
      });
    })
    .catch((err) => {
      viewerPromise = null;
      throw err;
    });

  return viewerPromise;
}

export function isPdfAnchor(anchor) {
  if (!anchor || anchor.tagName !== 'A') return false;
  if (anchor.hasAttribute('download') || anchor.hasAttribute('data-pdffolio-skip')) return false;
  const rawHref = anchor.getAttribute('href');
  if (!rawHref || rawHref.startsWith('#')) return false;
  try {
    const url = new URL(anchor.href, window.location.href);
    return (url.protocol === 'https:' || url.protocol === 'http:') && /\.pdf$/i.test(url.pathname);
  } catch {
    return false;
  }
}

export function derivePdfTitle(anchor) {
  const explicit = anchor.getAttribute('data-pdffolio-title') || anchor.getAttribute('aria-label');
  if (explicit && explicit.trim()) return explicit.trim();

  const heading = anchor.querySelector('.font-semibold, .font-bold, h2, h3, h4');
  if (heading && heading.textContent?.trim()) return heading.textContent.trim();

  const text = (anchor.textContent || '')
    .replace(/view\s*\/\s*download\s*pdf/gi, '')
    .replace(/view\s*\/\s*download/gi, '')
    .replace(/[\u2192→]/g, '')
    .trim();
  if (text) return text;

  try {
    const pathname = new URL(anchor.href, window.location.href).pathname;
    const filename = decodeURIComponent(pathname.split('/').pop() || 'Document');
    return filename.replace(/\.pdf$/i, '');
  } catch {
    return 'Document';
  }
}

function derivePdfKick() {
  return document.querySelector('h1')?.textContent?.trim() || 'Document';
}

export function documentSlug(url) {
  let segment = String(url || '').split('?')[0].split('#')[0];
  segment = segment.substring(segment.lastIndexOf('/') + 1);
  try {
    segment = decodeURIComponent(segment);
  } catch {
    /* keep raw segment */
  }
  return segment
    .replace(/\.pdf$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function openPdfFlipbook({ pdf, title = 'Document', kick = '', startPage = 0, flip = true, full = false }, opener = null) {
  return ensurePdffolio()
    .then((api) => api.open({ pdf, title, kick, startPage, flip, full }, opener))
    .catch(() => {
      const win = window.open(pdf, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = pdf;
    });
}

export function tagPagePdfLinks() {
  if (typeof document === 'undefined') return;
  const main = document.getElementById('main-content') || document;
  const anchors = main.querySelectorAll('a[href]');
  for (const anchor of anchors) {
    if (!isPdfAnchor(anchor)) continue;
    if (!anchor.hasAttribute('data-pdffolio-pdf')) {
      anchor.setAttribute('data-pdffolio-pdf', anchor.href);
    }
    if (!anchor.hasAttribute('data-pdffolio-title')) {
      anchor.setAttribute('data-pdffolio-title', derivePdfTitle(anchor));
    }
    if (!anchor.hasAttribute('data-pdffolio-kick')) {
      anchor.setAttribute('data-pdffolio-kick', derivePdfKick());
    }
    if (!anchor.hasAttribute('data-pdffolio-flip') && !anchor.hasAttribute('data-pdffolio-scroll')) {
      anchor.setAttribute('data-pdffolio-flip', '');
    }
  }
}

export function openHashSharedPdf() {
  if (typeof window === 'undefined') return;
  const routeKey = `${window.location.pathname}${window.location.hash}`;
  if (lastOpenedHashKey === routeKey) return;
  const match = /(?:^|[#&])read=([a-z0-9-]{1,60})(?:&page=([0-9]{1,4}))?/.exec(window.location.hash || '');
  if (!match) return;
  const links = document.querySelectorAll('[data-pdffolio-pdf]');
  const target = [...links].find((a) => documentSlug(a.getAttribute('data-pdffolio-pdf')) === match[1]);
  if (!target) return;
  lastOpenedHashKey = routeKey;
  openPdfFlipbook(
    {
      pdf: target.getAttribute('data-pdffolio-pdf'),
      title: target.getAttribute('data-pdffolio-title') || derivePdfTitle(target),
      kick: target.getAttribute('data-pdffolio-kick') || '',
      startPage: match[2] ? parseInt(match[2], 10) : 0,
      flip: !target.hasAttribute('data-pdffolio-scroll'),
      full: target.hasAttribute('data-pdffolio-full'),
    },
    target
  );
}

export function installPdffolio() {
  if (typeof document === 'undefined' || installed) return;
  installed = true;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const anchor = e.target?.closest ? e.target.closest('a[href]') : null;
    if (!anchor || !isPdfAnchor(anchor)) return;
    e.preventDefault();
    openPdfFlipbook(
      {
        pdf: anchor.getAttribute('data-pdffolio-pdf') || anchor.href,
        title: derivePdfTitle(anchor),
        kick: anchor.getAttribute('data-pdffolio-kick') || derivePdfKick(),
        flip: !anchor.hasAttribute('data-pdffolio-scroll'),
        full: anchor.hasAttribute('data-pdffolio-full'),
      },
      anchor
    );
  });

  ensurePdffolio().catch(() => {});
}
