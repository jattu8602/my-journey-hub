import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import {
  getProjectNote, githubPath, projectResumes, repositories, repositoryKinds,
  repositoryPath, repositoryTitle, resumes,
} from '@/data/portfolio';

const pageSize = 18;
const languages = [...new Set(repositories.map(repo => repo.language).filter(Boolean))].sort();
const ownCount = repositories.filter(repo => repo.kind !== 'team').length;
const featuredCount = repositories.filter(repo => Boolean(getProjectNote(repo))).length;
const sorted = [...repositories].sort((a, b) =>
  Number(Boolean(getProjectNote(b))) - Number(Boolean(getProjectNote(a))) ||
  repositoryTitle(a).localeCompare(repositoryTitle(b)));

export default function Code() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const kind = params.get('kind') ?? '';
  const language = params.get('language') ?? '';
  const resume = params.get('resume') ?? '';
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = sorted.filter(repo => {
    const note = getProjectNote(repo);
    const haystack = [repo.fullName, repo.description, repo.language, note?.title, note?.purpose, ...repo.topics]
      .join(' ').toLowerCase();
    return (!kind || repo.kind === kind) &&
      (!language || repo.language === language) &&
      (!resume || projectResumes(repo).some(entry => entry.slug === resume)) &&
      words.every(word => haystack.includes(word));
  });
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1));
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setParams(next, { replace: true });
  };
  const goToPage = (number: number) => {
    const next = new URLSearchParams(params);
    if (number > 1) next.set('page', String(number));
    else next.delete('page');
    setParams(next);
    document.getElementById('repository-results')?.scrollIntoView({ block: 'start' });
  };
  const filterClass = 'h-11 min-w-0 rounded-lg border border-border bg-background px-3 text-sm';

  return (
    <>
      <Navigation />
      <main className="mx-auto min-h-screen max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header>
          <h1 className="section-heading">Project library<span className="accent-dot" /></h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Browse my public GitHub work, from shipped products and college projects to coursework, experiments and forks.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-mono text-muted-foreground">
            <span><strong className="text-foreground">{ownCount}</strong> account repositories</span>
            <span><strong className="text-foreground">{featuredCount}</strong> project walkthroughs</span>
            <Link to="/resumes" className="inline-flex items-center gap-1 text-accent hover:underline">
              Role-specific resumes <ArrowUpRight size={14} aria-hidden />
            </Link>
          </div>
        </header>

        <div className="mt-9 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex items-center gap-2 rounded-lg border border-border bg-background px-3">
            <Search size={16} className="shrink-0 text-muted-foreground" aria-hidden />
            <span className="sr-only">Search repositories</span>
            <input className="min-h-11 w-full min-w-0 bg-transparent text-sm" value={query}
              onChange={event => setFilter('q', event.target.value)} placeholder="Search repositories" type="search" />
          </label>
          <select className={filterClass} aria-label="Repository type" value={kind} onChange={event => setFilter('kind', event.target.value)}>
            <option value="">All repository types</option>
            {Object.entries(repositoryKinds).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          <select className={filterClass} aria-label="Primary language" value={language} onChange={event => setFilter('language', event.target.value)}>
            <option value="">All languages</option>
            {languages.map(item => <option key={item} value={item ?? ''}>{item}</option>)}
          </select>
          <select className={filterClass} aria-label="Featured on resume" value={resume} onChange={event => setFilter('resume', event.target.value)}>
            <option value="">All resume matches</option>
            {resumes.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
        </div>

        <p id="repository-results" className="mb-4 mt-7 scroll-mt-24 text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? 'repository' : 'repositories'}
          {pageCount > 1 && ` · Page ${page} of ${pageCount}`}
        </p>
        {results.length === 0 && <Button variant="outline" onClick={() => setParams({})}>Clear filters</Button>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice((page - 1) * pageSize, page * pageSize).map(repo => {
            const matches = projectResumes(repo).length;
            return (
              <li key={repo.fullName} className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5">
                <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span>{repositoryKinds[repo.kind]}</span>
                  {repo.language && <span>{repo.language}</span>}
                  {repo.archived && <span>Archived</span>}
                </div>
                <h2 className="break-words text-lg font-semibold">
                  <Link to={repositoryPath(repo)} className="hover:underline">{repositoryTitle(repo)}</Link>
                </h2>
                <p className="mb-4 mt-2 flex-1 break-words text-sm leading-relaxed text-muted-foreground">
                  {getProjectNote(repo)?.purpose ?? (repo.description || 'Explore the available source files and repository documentation.')}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-sm">
                  <Link className="inline-flex items-center gap-1 font-medium text-accent hover:underline" to={repositoryPath(repo)}>
                    Project details <ArrowUpRight size={14} aria-hidden />
                  </Link>
                  <a className="inline-flex items-center gap-1 text-muted-foreground hover:underline" href={githubPath(repo)}>
                    <Github size={14} aria-hidden /> GitHub
                  </a>
                  {matches > 0 && <span className="text-xs text-muted-foreground">{matches} {matches === 1 ? 'resume' : 'resumes'}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        {pageCount > 1 && (
          <nav aria-label="Repository results pagination" className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="outline" disabled={page === 1} onClick={() => goToPage(page - 1)}>Previous</Button>
            <span className="text-sm text-muted-foreground">{page} / {pageCount}</span>
            <Button variant="outline" disabled={page === pageCount} onClick={() => goToPage(page + 1)}>Next</Button>
          </nav>
        )}
      </main>
    </>
  );
}
