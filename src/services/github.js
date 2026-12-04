// External I/O layer for fetching and caching public GitHub repositories (no API key needed)

const CACHE_KEY = 'envy-github-repos-v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

// Read recently fetched repos from sessionStorage to avoid hitting GitHub's 60 req/hr public limit
export function readCachedRepos() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (Date.now() - cached.savedAt < CACHE_TTL_MS && Array.isArray(cached.items)) {
      return cached.items;
    }
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  return null;
}

// Fetch the latest non-fork public repositories for a GitHub username
export async function fetchPublicRepos(username, signal) {
  const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  });

  if (!res.ok) {
    const msg =
      res.status === 403
        ? 'GitHub API rate limit reached for this IP. Try again later or open the profile directly.'
        : `GitHub returned HTTP ${res.status} while loading repositories.`;
    throw new Error(msg);
  }

  const data = await res.json();
  const items = Array.isArray(data)
    ? data
        .filter((repo) => !repo.fork)
        .slice(0, 6)
        .map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description || 'Repository source code on GitHub.',
          language: repo.language || 'Code',
          stars: repo.stargazers_count ?? 0,
          updatedAt: repo.updated_at,
          url: repo.html_url,
        }))
    : [];

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items }));
  } catch {
    // Ignore storage quota errors
  }

  return items;
}
