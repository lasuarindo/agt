import { createBrowserRouter } from 'react-router'
import LayoutMain from '@/app/layout/Layout'
import ErrorPage from '@/pages/error/ErrorPage'

import { 
  HomePage, AboutPage, ServicesPage, TechnologyPage, PartnersPage, ContactPage,
  FAQPage, PrivacyPolicyPage, TermsPage, OurTeamPage, OurClientsPage, AwardsPage, OurOfficesPage,
  ServiceHologramDetailPage, ServiceTafetaDetailPage, NotFoundPage
  // Dev previews disabled: AboutVisualsPreviewPage, OurTeamPreviewPage, ProcessVariantsPreviewPage, InvestorVariantsPreviewPage, ContactFormVariantsPreviewPage
} from '@/app/router/pages'

export const router = createBrowserRouter([ 
  {
    path: '/',
    element: <LayoutMain />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: '',
        element: <HomePage />
      },
      /*
        Dev previews are commented out now that the variants are chosen.
        ...(import.meta.env.DEV
          ? [{ path: '/dev/our-team', element: <OurTeamPreviewPage /> }]
          : []),
        ...(import.meta.env.DEV
          ? [{ path: '/dev/about-visuals', element: <AboutVisualsPreviewPage /> }]
          : []),
        ...(import.meta.env.DEV
          ? [{ path: '/dev/services-process', element: <ProcessVariantsPreviewPage /> }]
          : []),
        ...(import.meta.env.DEV
          ? [{ path: '/dev/partners-investors', element: <InvestorVariantsPreviewPage /> }]
          : []),
        ...(import.meta.env.DEV
          ? [{ path: '/dev/contact-form', element: <ContactFormVariantsPreviewPage /> }]
          : []),
      */
      {
        path: '/about',
        children: [
          {
            index: true,
            path: '',
            element: <AboutPage />
          },
          {
            path: 'our-team',
            element: <OurTeamPage />
          },
          {
            path: 'awards',
            element: <AwardsPage />
          },
          {
            path: 'offices',
            element: <OurOfficesPage />
          }
        ]
      },
      {
        path: '/services',
        children: [
          {
            path: '',
            index: true,
            element: <ServicesPage />
          },
          {
            path: 'hologram',
            element: <ServiceHologramDetailPage />
          },
          {
            path: 'tafeta',
            element: <ServiceTafetaDetailPage />
          }
        ],
      },
      {
        path: '/technology',
        element: <TechnologyPage />
      },
      {
        path: '/partners',
        children: [
          {
            index: true,
            path: '',
            element: <PartnersPage />
          },
          {
            path: 'our-client',
            element: <OurClientsPage />
          }
        ],
      },
      {
        path: '/contact',
        element: <ContactPage />
      },
      {
        path: '/faq',
        element: <FAQPage />
      },
      {
        path: '/privacy-policy',
        element: <PrivacyPolicyPage />
      },
      {
        path: '/term-condition',
        element: <TermsPage />
      },
      
      
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
]);