import { useCallback, useEffect, useState } from 'react';
import { fetchPublications } from '../lib/api';

/**
 * Loads the newest publications from the back office.
 * Returns { status: 'loading'|'error'|'ready', items, retry }.
 */
export default function usePublications(limit = 50) {
  const [state, setState] = useState({ status: 'loading', items: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', items: [] });
    fetchPublications({ limit, signal: controller.signal })
      .then((items) => setState({ status: 'ready', items }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', items: [] });
      });
    return () => controller.abort();
  }, [limit, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
