import { useEffect } from 'react';
import { ArrowUpRight, Code2, Download, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { getRepository, repositoryPath, repositoryTitle, resumeFile, resumes } from '@/data/portfolio';

export default function Resumes() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);
  return (
    <>
      <Navigation />
      <main className="mx-auto min-h-screen max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header>
          <h1 className="section-heading">Resumes<span className="accent-dot" /></h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Nine one-page versions of my resume, tailored to different roles. Open the PDF, download the LaTeX source or import the project into Overleaf.
          </p>
        </header>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {resumes.map(resume => (
            <article className="scroll-mt-24 rounded-xl border border-border bg-card p-5 target:border-accent sm:p-6" id={resume.slug} key={resume.slug}>
              <h2 className="text-xl font-semibold">{resume.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{resume.focus}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a href={resumeFile(resume, '.pdf')} target="_blank" rel="noopener noreferrer">
                    <FileText size={15} className="mr-1.5" aria-hidden /> Open PDF
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href={resumeFile(resume, '.tex')} download><Code2 size={15} className="mr-1.5" aria-hidden /> LaTeX source</a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href={resumeFile(resume, '_Overleaf.zip')} download><Download size={15} className="mr-1.5" aria-hidden /> Overleaf ZIP</a>
                </Button>
              </div>
              <h3 className="mt-5 border-t border-border pt-4 text-sm font-semibold">Linked projects</h3>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs">
                {resume.projects.map(key => {
                  const repo = getRepository(key);
                  return repo && (
                    <li key={key}>
                      <Link to={repositoryPath(repo)} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 hover:border-accent hover:underline">
                        {repositoryTitle(repo)} <ArrowUpRight size={12} aria-hidden />
                      </Link>
                    </li>
                  );
                })}
                {resume.notesMates && (
                  <li><a className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 hover:border-accent hover:underline" href="https://notesmates.in">
                    NotesMates <ArrowUpRight size={12} aria-hidden />
                  </a></li>
                )}
              </ul>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
