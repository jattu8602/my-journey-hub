import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="site-container site-page">
      <header className="site-page-header">
        <p className="site-eyebrow">404</p>
        <h1>Page not found</h1>
      </header>
      <div className="site-button-row">
        <Link to="/" className="site-button site-button-primary">Back home <ArrowRight size={17} aria-hidden /></Link>
        <Link to="/code" className="site-button site-button-secondary">Project library</Link>
      </div>
    </main>
  );
}
