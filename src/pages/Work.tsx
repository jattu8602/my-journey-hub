import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorkIndex from '@/components/WorkIndex';

export default function Work() {
  return (
    <main className="site-container site-page work-page">
      <header className="work-page-heading">
        <div>
          <p className="site-eyebrow">Projects by Nitesh Chourasiya</p>
          <h1>Selected<br />work<span>.</span></h1>
        </div>
        <div>
          <p>Applied AI, full-stack software, and devices. Each project opens its architecture, source files, and linked resumes.</p>
          <Link to="/code" className="site-inline-link">All repositories <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </header>
      <WorkIndex />
    </main>
  );
}
