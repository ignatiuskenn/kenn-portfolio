// Live GitHub public repositories feed with Loading, Empty, Error, and Ready states
import { ArrowUpRight, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import { useGithubRepos } from '../../../hooks/useGithubRepos';

export default function GithubRepos() {
  const { status, items, error, refresh } = useGithubRepos(PROFILE.githubUsername);

  return (
    <div
      aria-live="polite"
      className="chrome-edge-top reveal-block mt-12 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-[clamp(1.25rem,3vw,2rem)]"
    >
      {/* Feed header with manual refresh and profile link */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="m-0 font-[var(--font-display)] text-lg font-bold uppercase tracking-tight text-[var(--ink)]">
            Live GitHub Feed
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
            Fetched live from api.github.com/users/{PROFILE.githubUsername}/repos
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={refresh} disabled={status === 'loading'} className="btn-ghost">
            <RefreshCw size={14} aria-hidden="true" />
            <span>{status === 'loading' ? 'Refreshing...' : 'Refresh'}</span>
          </button>
          <a
            href={`https://github.com/${PROFILE.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <span>@{PROFILE.githubUsername}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Loading state */}
      {status === 'loading' && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xs border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5"
        >
          <p className="m-0 text-sm text-[var(--ink-secondary)]">
            Loading public repositories from GitHub for @{PROFILE.githubUsername}...
          </p>
        </div>
      )}

      {/* Error state with Retry button */}
      {status === 'error' && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xs border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5"
        >
          <p className="m-0 text-sm text-[var(--ink-secondary)]">{error}</p>
          <button type="button" onClick={refresh} className="btn-outline">
            Try Again
          </button>
        </div>
      )}

      {/* Empty state */}
      {status === 'empty' && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xs border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5">
          <p className="m-0 text-sm text-[var(--ink-secondary)]">
            No non-fork public repositories were returned for @{PROFILE.githubUsername}.
          </p>
          <a
            href={`https://github.com/${PROFILE.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Visit GitHub Profile
          </a>
        </div>
      )}

      {/* Ready state: 3-column responsive repo grid */}
      {status === 'ready' && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-col justify-between gap-3 rounded-xs border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-inherit no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="m-0 font-mono text-sm font-medium break-words text-[var(--ink)]">
                    {repo.name}
                  </h4>
                  <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {repo.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
                <span>{repo.language}</span>
                <span className="inline-flex items-center gap-1">
                  <Star size={12} aria-hidden="true" />
                  {repo.stars}
                </span>
                {repo.updatedAt && (
                  <span>
                    Updated{' '}
                    {new Date(repo.updatedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
