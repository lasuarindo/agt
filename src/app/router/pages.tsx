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

const HomePage              = lazy(() => import("@/pages/home/Home"));
const AboutPage             = lazy(() => import('@/pages/about/About'));
const ServicesPage = lazy(() => import("@/pages/services/Services"));
const TechnologyPage = lazy(() => import("@/pages/technology/Technology"));
const PartnersPage = lazy(() => import("@/pages/partners/Partners"));
const ContactPage           = lazy(() => import('@/pages/contact/Contact'));
const FAQPage = lazy(() => import("@/pages/faq/FAQ"));
const PrivacyPolicyPage = lazy(() => import("@/pages/legal/privacy-policy/PrivacyPolicy"));
const TermsPage = lazy(() => import("@/pages/legal/term-conditions/TermConditions"));

const OurTeamPage = lazy(() => import('@/pages/about/our-team/OurTeam'));
const OurClientsPage = lazy(() => import('@/pages/partners/our-clients/OurClients'));
const AwardsPage = lazy(() => import('@/pages/about/awards/Awards'));
const ServiceHologramDetailPage = lazy(() => import('@/pages/services/hologram/Hologram'));
const ServiceTafetaDetailPage = lazy(() => import('@/pages/services/tafeta/Tafeta'));
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFound'));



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
