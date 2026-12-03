// import { createBrowserRouter } from "react-router";
import { lazy } from 'react';

// import HomePage from '@/pages/Home';
// import AboutPage from '@/pages/About';
// import ServicesPage from '@/pages/Services';
// import TechnologyPage from '@/pages/Technology';
// import PartnersPage from '@/pages/Partners';
// import ContactPage from '@/pages/Contact';
// import FAQPage from '@/pages/FAQ';
// import PrivacyPolicyPage from '@/pages/PrivacyPolicy';
// import TermsPage from '@/pages/TermConditions';

const HomePage              = lazy(() => import("@/pages/Home"));
const AboutPage             = lazy(() => import('@/pages/About'));
const ServicesPage = lazy(() => import("@/pages/Services"));
const TechnologyPage = lazy(() => import("@/pages/Technology"));
const PartnersPage = lazy(() => import("@/pages/Partners"));
const ContactPage           = lazy(() => import('@/pages/Contact'));
const FAQPage = lazy(() => import("@/pages/FAQ"));
const PrivacyPolicyPage = lazy(() => import("@/pages/legal/PrivacyPolicy"));
const TermsPage = lazy(() => import("@/pages/legal/TermConditions"));

const OurTeamPage = lazy(() => import('@/pages/about/OurTeam'));
const OurClientsPage = lazy(() => import('@/pages/partners/OurClients'));
const AwardsPage = lazy(() => import('@/pages/about/Awards'));
const ServiceHologramDetailPage = lazy(() => import('@/pages/services/Hologram'));
const ServiceTafetaDetailPage = lazy(() => import('@/pages/services/Tafeta'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));



// import Home                 from "@/pages/Home"
// import AboutPage            from '@/pages/About';
// import ContactPage          from '@/pages/Contact';
// import HelpPage             from '@/pages/Help';
// import PrivacyPolicyPage    from '@/pages/PrivacyPolicy';
// import TermsPage            from '@/pages/TermCondition';
// // import Scan                 from '@/pages/scanner/Scan'
// import ScanHome             from '@/pages/scanner/Home';
// import ScanCameraPage       from '@/pages/scanner/Camera';
// import ScanSearchPage       from '@/pages/scanner/Search';
// import ScanResultPage       from '@/pages/scanner/Result';
// import ErrorPage            from '@/pages/error/Error'


export { 
  HomePage,
  AboutPage,
  ServicesPage,
  TechnologyPage,
  PartnersPage,
  ContactPage,
  FAQPage,
  PrivacyPolicyPage,
  TermsPage,
  OurTeamPage,
  OurClientsPage,
  AwardsPage,
  ServiceHologramDetailPage,
  ServiceTafetaDetailPage,
  NotFoundPage
}
