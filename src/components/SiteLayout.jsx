import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import PreOrderPanel from './PreOrderPanel';

function SiteLayout({ navigationRef }) {
  const { pathname, hash } = useLocation();
  const isMenuPage = pathname === '/menu';

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <>
      <SiteHeader navigationRef={navigationRef} />
      <main key={pathname} className={`page-transition${isMenuPage ? ' menu-route-main' : ''}`}>
        <Outlet />
      </main>
      <SiteFooter />
      <PreOrderPanel />
    </>
  );
}

export default SiteLayout;
