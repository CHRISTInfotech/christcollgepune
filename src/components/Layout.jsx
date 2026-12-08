import { useEffect, useState } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import { pageTransition } from '../motion/variants';
import { standard } from '../motion/transitions';
import { installPdffolio, openHashSharedPdf, tagPagePdfLinks } from '../utils/pdffolio';

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Disable browser's automatic scroll restoration so SPA route transitions and back/forward always start at top
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    installPdffolio();
  }, []);

  useEffect(() => {
    // Scroll window immediately to the top whenever pathname or search params change
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return undefined;

    const syncPdfLinks = () => {
      tagPagePdfLinks();
      openHashSharedPdf();
    };

    syncPdfLinks();
    const observer = new MutationObserver(syncPdfLinks);
    observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-cc-sm focus:bg-cc-primary-deeper focus:px-5 focus:py-3 focus:text-cc-text-light"
      >
        Skip to main content
      </a>

      <Header
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((open) => !open)}
        onCloseDrawer={() => setIsDrawerOpen(false)}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          id="main-content"
          className="flex-1"
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          transition={standard}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
      <ScrollToTop isDrawerOpen={isDrawerOpen} />
    </div>
  );
}
