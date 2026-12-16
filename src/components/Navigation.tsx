import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

const navItems = [
  { label: 'Work', href: '/work' },
  { label: 'Repositories', href: '/code' },
  { label: 'Writing', href: '/blogs' },
  { label: 'About', href: '/#about' },
  { label: 'Resumes', href: '/resumes' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const renderLinks = () => navItems.map(({ label, href }) => {
    const isAnchor = href.startsWith('/#');
    const active = isAnchor ? pathname === '/' && hash === href.slice(1)
      : pathname === href || pathname.startsWith(href + '/') || (href === '/blogs' && pathname.startsWith('/blog/'));
    return (
      <Link key={href} className="site-nav-link" to={href}
        aria-current={active ? (isAnchor ? 'location' : 'page') : undefined}
        onClick={() => setMenuOpen(false)}>{label}</Link>
    );
  });

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-container site-header-inner">
        <NavLink className="site-brand" to="/" onClick={() => setMenuOpen(false)} aria-label="Nitesh Chourasiya, home">
          <span className="site-mark" aria-hidden="true">N<span>.</span></span>
          <span>Nitesh Chourasiya</span>
        </NavLink>
        <nav className="site-nav-desktop" aria-label="Main navigation">{renderLinks()}</nav>
        <div className="site-header-actions">
          <button type="button" className="site-icon-button" onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
          </button>
          <Link to="/#contact" className="site-contact-link" onClick={() => setMenuOpen(false)}>
            Contact <ArrowUpRight size={15} aria-hidden />
          </Link>
          <button type="button" className="site-icon-button site-menu-toggle" onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle menu">
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      <nav data-lenis-prevent className="site-container site-nav-mobile" id="mobile-navigation" hidden={!menuOpen} aria-label="Mobile navigation">
        {renderLinks()}
        <Link className="site-nav-link" to="/#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}
