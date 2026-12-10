import { Suspense } from 'react';
import { ScrollRestoration, Outlet, useLocation } from 'react-router';
import HeaderMain from '@/app/layout/Header';
import FooterMain from '@/app/layout/Footer';
import RouteLoading from '@/app/layout/RouteLoading';
import { ScrollToTop } from '@/shared/ui/ScrollToTop';
import { Seo } from '@/shared/seo/Seo';



export default function LayoutMain() {
  const location = useLocation();

  return (
    <>
      <Seo />
      <HeaderMain />
      
      <main id="main" className="flex-1" key={location.pathname}>
        <Suspense fallback={<RouteLoading />}>
          <Outlet />
        </Suspense>
      </main>
      
      <FooterMain />
      
      <ScrollToTop />

      <ScrollRestoration />
    </>
  );
}