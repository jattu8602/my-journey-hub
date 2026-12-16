import { useEffect } from 'react';
import { scrollToPageTarget } from '@/hooks/useLenis';
import { ArrowUpRight, Code2, Download, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getRepository, repositoryPath, repositoryTitle, resumeFile, resumes } from '@/data/portfolio';

export default function Resumes() {
  const { hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) scrollToPageTarget(target);
  }, [hash]);
  return (
    <main className="site-container site-page">
        <header className="site-page-header">
          <p className="site-eyebrow">Applications</p>
          <h1>Resumes</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Nine one-page versions of my resume, tailored to different roles. Open the PDF, download the LaTeX source or import the project into Overleaf.
          </p>
        </header>
        <nav className="resume-jump" aria-label="Jump to a resume">
          {resumes.map(resume => <Link key={resume.slug} to={`#${resume.slug}`} aria-current={hash === `#${resume.slug}` ? 'location' : undefined}>{resume.title}</Link>)}
        </nav>
        <div className="resume-grid">
          {resumes.map(resume => (
            <article className="site-panel resume-card" id={resume.slug} key={resume.slug}>
              <div className="resume-card-title"><FileText size={20} aria-hidden /><h2>{resume.title}</h2></div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{resume.focus}</p>
              <div className="site-button-row mt-4">
                <a className="site-button site-button-primary" href={resumeFile(resume, '.pdf')} target="_blank" rel="noopener noreferrer">
                  <FileText size={15} aria-hidden /> Open PDF
                </a>
                <a className="site-button site-button-secondary" href={resumeFile(resume, '.tex')} download><Code2 size={15} aria-hidden /> LaTeX source</a>
                <a className="site-button site-button-secondary" href={resumeFile(resume, '_Overleaf.zip')} download><Download size={15} aria-hidden /> Overleaf ZIP</a>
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
  );
}
