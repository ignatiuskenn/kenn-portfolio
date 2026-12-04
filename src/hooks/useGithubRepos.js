// React hook wrapping the GitHub repository service with loading, empty, error, and refresh states
import { useCallback, useEffect, useState } from 'react';
import { fetchPublicRepos, readCachedRepos } from '../services/github';

export function useGithubRepos(username) {
  // Hydrate immediately from cache when fresh so revisiting avoids a redundant API call
  const [state, setState] = useState(() => {
    const cached = readCachedRepos();
    if (cached) {
      return { status: cached.length ? 'ready' : 'empty', items: cached, error: '' };
    }
    return { status: 'loading', items: [], error: '' };
  });

  // Initial fetch on mount when no fresh cache exists
  useEffect(() => {
    if (readCachedRepos()) return;
    const controller = new AbortController();

    fetchPublicRepos(username, controller.signal)
      .then((items) => {
        setState({ status: items.length ? 'ready' : 'empty', items, error: '' });
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setState({
          status: 'error',
          items: [],
          error: err instanceof Error ? err.message : 'Unable to reach GitHub right now.',
        });
      });

    return () => controller.abort();
  }, [username]);

  // Manual refresh handler triggered by the Refresh or Try Again button
  const refresh = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'loading', error: '' }));
    try {
      const items = await fetchPublicRepos(username);
      setState({ status: items.length ? 'ready' : 'empty', items, error: '' });
    } catch (err) {
      setState({
        status: 'error',
        items: [],
        error: err instanceof Error ? err.message : 'Unable to reach GitHub right now.',
      });
    }
  }, [username]);

  return { ...state, refresh };
}
