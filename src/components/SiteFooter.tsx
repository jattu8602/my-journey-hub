import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer-inner">
        <Link className="site-brand" to="/">
          <span className="site-mark" aria-hidden="true">N<span>.</span></span>
          <span>Nitesh Chourasiya</span>
        </Link>
        <nav aria-label="Footer" className="site-footer-links">
          <Link to="/work">Selected work</Link>
          <Link to="/code">Repositories</Link>
          <Link to="/resumes">Resumes</Link>
          <Link to="/design">Gazette</Link>
          <Link to="/dragon">3D lab</Link>
          <a href="https://github.com/jattu8602">GitHub <ArrowUpRight size={13} aria-hidden /></a>
        </nav>
      </div>
    </footer>
  );
}
