import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const HASH_RETRIES = 30; // ~3 s: covers lazily loaded pages and API content
const HASH_RETRY_DELAY = 100;

/**
 * SPA scroll handling:
 * - new page (PUSH/REPLACE): back to the top, or to the element named by the #hash;
 * - back/forward (POP): left to the browser.
 * Query-string changes (catalogue filters…) do not scroll.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'POP' && !hash) return undefined;

    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    // The target may not be rendered yet (lazy content): retry a few times.
    // A malformed hash (e.g. "#50%") must not crash the whole layout.
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      id = hash.slice(1);
    }
    let tries = 0;
    let timer;
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        return;
      }
      tries += 1;
      if (tries < HASH_RETRIES) timer = window.setTimeout(scrollToTarget, HASH_RETRY_DELAY);
    };
    scrollToTarget();
    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigationType]);

  return null;
}
