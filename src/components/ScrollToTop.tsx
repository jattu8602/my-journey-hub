import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    // Enable browser's default scroll restoration for back/forward navigation validity
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }

    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ block: 'start' });
        return;
      }
    }

    // Only force scroll to top for PUSH (new page) or REPLACE events
    // For POP (back/forward button), let native browser restoration handle it
    if (navType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navType]);

  return null;
};

export default ScrollToTop;
