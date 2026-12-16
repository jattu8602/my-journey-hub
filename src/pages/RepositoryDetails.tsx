import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, File, Folder, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import {
  getProjectNote, getRepository, githubPath, projectResumes, repositoryKinds, repositoryTitle, resumeFile, treePath,
  type Repository, type RepositoryTree,
} from '@/data/portfolio';

const signals = [
  ['Application source', /^(src|app|lib|pages|packages|apps|cmd|server|client|frontend|backend|firmware)(\/|$)/i],
  ['Public assets', /^(public|static|assets|media)(\/|$)/i],
  ['Data and schema', /(^|\/)(prisma|migrations|schemas|datasets|data)(\/|$)/i],
  ['Experiments and models', /(^|\/)(notebooks|models|experiments)(\/|$)|\.ipynb$/i],
  ['Tests', /(^|\/)(tests?|__tests__|spec)(\/|$)|\.(test|spec)\.[^/]+$/i],
  ['Build and deployment', /(^|\/)(\.github\/workflows|Dockerfile[^/]*|compose\.[^/]+|docker-compose[^/]*|vercel\.json|package\.json|pyproject\.toml|requirements[^/]*\.txt|Cargo\.toml|pom\.xml|go\.mod|pubspec\.yaml|Makefile)(\/|$)/i],
  ['Project documentation', /^(readme(\.[^/]+)?|docs|documentation)(\/|$)/i],
] as const;

type FileNode = { path: string; label: string; folder: boolean; children: FileNode[] };

function buildTree(paths: string[]) {
  const nodes = new Map<string, FileNode>();
  const roots: FileNode[] = [];
  const ordered = [...paths].sort();
  for (const path of ordered) {
    const clean = path.replace(/\/$/, '');
    const parts = clean.split('/');
    let children = roots;
    for (let index = 0; index < parts.length; index += 1) {
      const key = parts.slice(0, index + 1).join('/');
      let node = nodes.get(key);
      if (!node) {
        node = { path: key, label: parts[index], folder: index < parts.length - 1 || path.endsWith('/'), children: [] };
        nodes.set(key, node);
        children.push(node);
      }
      children = node.children;
    }
  }
  return roots;
}

const encodePath = (path: string) => path.split('/').map(encodeURIComponent).join('/');
const branchUrl = (repo: Repository, branch: string) => `${githubPath(repo)}/tree/${encodeURIComponent(branch)}`;
const fileUrl = (repo: Repository, branch: string, path: string, directory = false) =>
  `${githubPath(repo)}/${directory ? 'tree' : 'blob'}/${encodeURIComponent(branch)}/${encodePath(path)}`;

function TreeNode({ node, repo, branch }: { node: FileNode; repo: Repository; branch: string }) {
  const [expanded, setExpanded] = useState(false);
  const url = fileUrl(repo, branch, node.path, node.folder);
  if (!node.folder || !node.children.length) return (
    <li>
      <a href={url} className="inline-flex max-w-full items-start gap-2 break-all rounded px-1 py-1 hover:underline">
        {node.folder ? <Folder className="mt-0.5 shrink-0" size={15} aria-hidden />
          : <File className="mt-0.5 shrink-0" size={15} aria-hidden />}
        {node.label}
      </a>
    </li>
  );
  return (
    <li>
      <details onToggle={event => setExpanded(event.currentTarget.open)}>
        <summary className="cursor-pointer break-all rounded px-1 py-1 hover:bg-muted">
          <Folder className="mx-1 inline" size={15} aria-hidden />{node.label}
        </summary>
        {expanded && (
          <div className="ml-3 border-l border-border pl-3">
            <a href={url} className="px-1 text-xs text-accent hover:underline">Open folder on GitHub</a>
            <ul className="mt-1">
              {node.children.map(child => <TreeNode key={child.path} node={child} repo={repo} branch={branch} />)}
            </ul>
          </div>
        )}
      </details>
    </li>
  );
}

function Files({ repo, tree }: { repo: Repository; tree: RepositoryTree }) {
  const [query, setQuery] = useState('');
  const root = useMemo(() => buildTree(tree.paths), [tree.paths]);
  const search = query.trim().toLowerCase();
  const matches = search ? tree.paths.filter(path => path.toLowerCase().includes(search)) : [];

  if (!tree.paths.length) return (
    <p className="mt-3 text-sm text-muted-foreground">
      {tree.state === 'empty' ? 'This repository has no tracked files in the snapshot.' : 'File paths are available from the repository on GitHub.'}
    </p>
  );

  return (
    <>
      <p className="mt-2 text-sm text-muted-foreground">
        {tree.paths.length.toLocaleString()} indexed paths on <code>{tree.branch}</code>.
        {tree.trimmed && ' Browse GitHub for the complete directory tree.'}
      </p>
      <label className="mt-4 block text-sm font-medium">
        Find a file or folder
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="Filter by path" className="mt-2 block w-full rounded-lg border border-border bg-background px-3 py-2 font-normal" />
      </label>
      <div className="mt-4 rounded-lg border border-border bg-muted/20 p-3 font-mono text-xs sm:text-sm">
        {search ? (
          <>
            <p className="mb-2 text-muted-foreground" aria-live="polite">{matches.length} matches</p>
            <ul>
              {matches.map(path => (
                <li key={path}>
                  <a href={fileUrl(repo, tree.branch, path.replace(/\/$/, ''), path.endsWith('/'))}
                    className="block break-all rounded px-1 py-1 hover:underline">{path}</a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <ul>{root.map(node => <TreeNode key={node.path} node={node} repo={repo} branch={tree.branch} />)}</ul>
        )}
      </div>
    </>
  );
}

function RepositoryPage({ repo }: { repo: Repository }) {
  const [tree, setTree] = useState<RepositoryTree>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const note = getProjectNote(repo);
  const linked = projectResumes(repo);
  const branch = tree?.branch ?? repo.branch;
  const readme = tree?.paths.find(path => /^readme(\.[^/]+)?$/i.test(path));
  const components = tree ? signals.map(([label, pattern]) => ({
    label, matches: tree.paths.filter(path => !path.endsWith('/') && pattern.test(path)).slice(0, 3),
  })).filter(group => group.matches.length) : [];

  useEffect(() => {
    const controller = new AbortController();
    fetch(treePath(repo), { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Repository file index unavailable');
        return response.json();
      })
      .then(data => { if (!controller.signal.aborted) setTree(data); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [repo, attempt]);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
      <Link to="/code" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
        <ArrowLeft size={16} aria-hidden /> Project library
      </Link>
      <header className="mt-7 border-b border-border pb-8">
        <p className="mb-2 break-words text-sm text-muted-foreground">{repo.fullName} · {repositoryKinds[repo.kind]}{repo.language && ` · ${repo.language}`}{repo.archived && ' · Archived'}</p>
        <h1 className="section-heading break-words">{repositoryTitle(repo)}<span className="accent-dot" /></h1>
        <p className="mt-4 max-w-3xl break-words text-lg leading-relaxed text-muted-foreground">
          {note?.purpose ?? (repo.description || 'Explore the available source files and repository documentation.')}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild><a href={githubPath(repo)}><Github className="mr-2" size={16} aria-hidden /> GitHub repository</a></Button>
          {readme && <Button asChild variant="outline"><a href={fileUrl(repo, branch, readme)}>README <ExternalLink className="ml-2" size={14} aria-hidden /></a></Button>}
          <Button asChild variant="outline"><a href={branchUrl(repo, branch)}>GitHub source tree <ExternalLink className="ml-2" size={14} aria-hidden /></a></Button>
        </div>
      </header>

      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,0.52fr)] lg:items-start">
        <div className="min-w-0 space-y-5">
          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Architecture</h2>
            {note && (
              <>
                <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm" aria-label="System flow">
                  {note.flow.map((step, index) => (
                    <li className="inline-flex items-center gap-2" key={step}>
                      {index > 0 && <ArrowRight size={14} className="text-muted-foreground" aria-hidden />}
                      <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{note.design}</p>
              </>
            )}
            {components.length > 0 && (
              <>
                <h3 className="mb-2 mt-5 text-sm font-semibold">Components visible in the source tree</h3>
                <dl className="divide-y divide-border">
                  {components.map(group => (
                    <div key={group.label} className="grid gap-1 py-2.5 text-sm sm:grid-cols-[10rem_minmax(0,1fr)]">
                      <dt className="font-medium">{group.label}</dt>
                      <dd className="flex flex-wrap gap-x-3 gap-y-1">
                        {group.matches.map(path => (
                          <a className="break-all font-mono text-xs text-accent hover:underline" key={path} href={fileUrl(repo, branch, path)}>{path}</a>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {!note && components.length === 0 && (
              <p className="mt-2 text-sm text-muted-foreground">Check the source tree and GitHub documentation for implementation details.</p>
            )}
          </section>

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Files and folders</h2>
            {failed && (
              <p className="mt-3 text-sm text-muted-foreground" role="alert">
                The file index could not be loaded.{' '}
                <button className="font-medium text-accent underline" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button>
              </p>
            )}
            {!tree && !failed && <p className="mt-3 text-sm text-muted-foreground" role="status">Loading file index…</p>}
            {tree && <Files repo={repo} tree={tree} />}
          </section>
        </div>

        <aside className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-xl font-semibold">Featured on</h2>
          {linked.length ? (
            <ul className="mt-3 divide-y divide-border">
              {linked.map(resume => (
                <li key={resume.slug} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <Link className="inline-flex items-center gap-2 text-sm text-accent hover:underline" to={`/resumes#${resume.slug}`}>
                    {resume.title} <ArrowRight size={14} className="shrink-0" aria-hidden />
                  </Link>
                  <a href={resumeFile(resume, '.pdf')} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:underline" aria-label={`Open ${resume.title} PDF`}>PDF</a>
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-muted-foreground">This repository has no direct link in the current resume set.</p>}
          <Link to="/resumes" className="mt-4 inline-block text-sm text-accent hover:underline">View all resumes</Link>
        </aside>
      </div>
    </main>
  );
}

export default function RepositoryDetails() {
  const { owner, repository } = useParams();
  const repo = getRepository(`${owner}/${repository}`);
  return (
    <>
      <Navigation />
      {repo ? <RepositoryPage key={repo.fullName} repo={repo} /> : (
        <main className="mx-auto max-w-5xl px-5 pb-20 pt-28">
          <h1 className="section-heading">Repository unavailable</h1>
          <Link to="/code" className="mt-4 inline-block text-accent hover:underline">Back to the project library</Link>
        </main>
      )}
    </>
  );
}
