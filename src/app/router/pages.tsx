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
const PrivacyPolicyPage = lazy(() => import("@/pages/legal/pages/privacy-policy/PrivacyPolicy"));
const TermsPage = lazy(() => import("@/pages/legal/pages/term-conditions/TermConditions"));

const OurTeamPage = lazy(() => import('@/pages/about/pages/our-team/OurTeam'))
const OurOfficesPage = lazy(() => import('@/pages/about/pages/offices/OurOffices'));
const OurClientsPage = lazy(() => import('@/pages/partners/pages/our-clients/OurClients'));
const AwardsPage = lazy(() => import('@/pages/about/pages/awards/Awards'));
const ServiceHologramDetailPage = lazy(() => import('@/pages/services/pages/hologram/Hologram'));
const ServiceTafetaDetailPage = lazy(() => import('@/pages/services/pages/tafeta/Tafeta'));
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFound'));

// Dev previews are commented out now that the variants are chosen.
// const OurTeamPreviewPage = lazy(() => import('@/pages/about/pages/our-team/OurTeamPreview'));
// const AboutVisualsPreviewPage = lazy(() => import('@/pages/about/components/AboutVisualsPreview'))
// const ProcessVariantsPreviewPage = lazy(() => import('@/pages/services/components/ProcessVariantsPreview'))
// const InvestorVariantsPreviewPage = lazy(() => import('@/pages/partners/components/InvestorVariantsPreview'))
// const ContactFormVariantsPreviewPage = lazy(() => import('@/pages/contact/components/ContactFormVariantsPreview'));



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
  OurOfficesPage,
  OurClientsPage,
  AwardsPage,
  ServiceHologramDetailPage,
  ServiceTafetaDetailPage,
  NotFoundPage
  // Dev previews are commented out now that the variants are chosen.
  // AboutVisualsPreviewPage,
  // ProcessVariantsPreviewPage,
  // InvestorVariantsPreviewPage,
  // ContactFormVariantsPreviewPage,
  // OurTeamPreviewPage
}
