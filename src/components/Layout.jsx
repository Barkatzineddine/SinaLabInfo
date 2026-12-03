import { Suspense, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Nav from './Nav';
import ScrollToTop from './ScrollToTop';
import { PageSkeleton } from './Skeletons';

// Shared page frame: skip link, header, main content, footer.
// `children` replaces the <Outlet/> (used by the route error boundary).
export default function Layout({ children }) {
  const mainRef = useRef(null);

  // Moves the focus to <main> without changing the URL hash (the router owns it).
  function skipToContent(event) {
    event.preventDefault();
    mainRef.current?.focus();
    mainRef.current?.scrollIntoView();
  }

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#contenu" onClick={skipToContent}>
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu" ref={mainRef} tabIndex={-1} className="site-main">
        {/* Code-split pages: skeleton while the page's chunk downloads (first visit only;
            later navigations keep the current page on screen until the next one is ready). */}
        <Suspense fallback={<PageSkeleton />}>{children ?? <Outlet />}</Suspense>
      </main>
      <Footer />
    </>
  );
}
