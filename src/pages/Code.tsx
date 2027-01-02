import { useEffect, useState } from 'react';
import { ArrowUpRight, Star, GitFork, Code2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Jugnu } from '@/components/ol/Jugnu';
import { Wave, Waves } from '@/components/ol/bits';

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
}

const languageColors: Record<string, string> = {
  JavaScript: '#f2ad1c', TypeScript: '#3178c6', Python: '#2fa36b', Java: '#f47b2f', HTML: '#e34c26', CSS: '#7b4fc4',
  'C++': '#f34b7d', C: '#6e7681', Ruby: '#cc342d', Go: '#00add8', Rust: '#c2530d', PHP: '#7377ad', Swift: '#f05138',
  Kotlin: '#a97bff', Dart: '#00b4ab', 'Jupyter Notebook': '#da5b0b', Shell: '#4c9a2a',
};

const REPOS_PER_PAGE = 9;

const Code = () => {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/users/jattu8602/repos?sort=updated&per_page=100'
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }
        
        const data = await response.json();
        setRepos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const totalPages = Math.ceil(repos.length / REPOS_PER_PAGE);
  const startIndex = (currentPage - 1) * REPOS_PER_PAGE;
  const currentRepos = repos.slice(startIndex, startIndex + REPOS_PER_PAGE);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-10 md:pt-12">
      <header className="tile bg-grape px-6 py-9 text-cream md:px-10 md:py-12">
        <Wave className="right-0 top-0 w-64 text-grape-2/60" />
        <Waves className="inset-x-0 bottom-0 h-20 w-full text-grape-3" />
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <span className="tag bg-sun text-night">Code · live from GitHub</span>
            <h1 className="mt-5 font-display font-black leading-[1.04] text-[clamp(2.3rem,6vw,4.2rem)]">
              Open <span className="slab bg-night">source</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg">
              Every public repository on my GitHub, most recently updated first.
            </p>
            <a href="https://github.com/jattu8602" target="_blank" rel="noopener noreferrer" className="btn btn-sun group mt-6">
              <Code2 className="h-4 w-4" /> @jattu8602 on GitHub
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <Jugnu wave className="hidden h-44 w-auto md:block" />
        </div>
      </header>

      {loading && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card-ol animate-pulse p-6">
              <div className="mb-4 h-3 w-20 rounded-full bg-paper2" />
              <div className="mb-3 h-5 w-3/4 rounded-full bg-paper2" />
              <div className="mb-2 h-3 w-full rounded-full bg-paper2" />
              <div className="h-3 w-2/3 rounded-full bg-paper2" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="card-ol mt-8 flex flex-col items-center gap-3 px-6 py-14 text-center">
          <Jugnu mood="wow" className="h-28 w-auto" />
          <p className="font-display text-2xl font-extrabold">GitHub didn't answer</p>
          <p className="max-w-sm text-ink2">The repository list could not be loaded just now. It is usually a rate limit, and it clears within the hour.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <button onClick={() => window.location.reload()} className="btn btn-primary btn-sm">Try again</button>
            <a href="https://github.com/jattu8602?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">Open GitHub instead</a>
          </div>
        </div>
      )}

      {!loading && !error && repos.length === 0 && (
        <div className="card-ol mt-8 px-6 py-14 text-center">
          <p className="text-ink2">No public repositories found.</p>
        </div>
      )}

      {!loading && !error && repos.length > 0 && (
        <>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {currentRepos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" data-cursor="Open" className="card-ol lift group flex h-full flex-col p-6">
                  <div className="flex items-center gap-2">
                    {repo.language && (
                      <span className="tag bg-paper2 text-ink">
                        <span className="h-2 w-2 rounded-full" style={{ background: languageColors[repo.language] ?? 'hsl(var(--ink3))' }} />
                        {repo.language}
                      </span>
                    )}
                    <span className="ml-auto grid h-8 w-8 place-items-center rounded-full border border-ink/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-grape group-hover:bg-grape group-hover:text-cream">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h2 className="mt-4 break-words font-display text-xl font-extrabold leading-snug">{repo.name}</h2>
                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-ink2">{repo.description || 'No description yet.'}</p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 3).map((topic) => <span key={topic} className="chip">{topic}</span>)}
                    </div>
                  )}

                  <div className="mt-auto flex items-center gap-4 pt-5 text-[13px] text-ink2">
                    <span className="flex items-center gap-1"><Star className="h-4 w-4 text-sun-2" /> {repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork className="h-4 w-4" /> {repo.forks_count}</span>
                    <span className="ml-auto font-mono text-[11px]">{formatDate(repo.updated_at)}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pages">
              <button onClick={() => handlePageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="top-icon disabled:cursor-not-allowed disabled:opacity-30" aria-label="Previous page">
                <ChevronLeft className="h-5 w-5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const showPage = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                const showEllipsis = (page === 2 && currentPage > 3) || (page === totalPages - 1 && currentPage < totalPages - 2);
                if (!showPage && !showEllipsis) return null;
                if (showEllipsis && !showPage) return <span key={page} className="px-1 text-ink2">…</span>;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`h-10 w-10 rounded-full font-display text-sm font-bold transition-colors ${currentPage === page ? 'bg-pill text-pill-fg' : 'border border-line hover:border-ink/40'}`}
                  >
                    {page}
                  </button>
                );
              })}
              <button onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="top-icon disabled:cursor-not-allowed disabled:opacity-30" aria-label="Next page">
                <ChevronRight className="h-5 w-5" />
              </button>
            </nav>
          )}

          <p className="mt-4 text-center font-mono text-[11px] text-ink2">
            {startIndex + 1}–{Math.min(startIndex + REPOS_PER_PAGE, repos.length)} of {repos.length} repositories
          </p>
        </>
      )}
    </main>
  );
};

export default Code;
