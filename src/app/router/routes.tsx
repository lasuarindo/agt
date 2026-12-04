import { createBrowserRouter } from 'react-router'
import LayoutMain from '@/app/layout/Layout'
import ErrorPage from '@/pages/error/ErrorPage'

import { 
  HomePage, AboutPage, ServicesPage, TechnologyPage, PartnersPage, ContactPage,
  FAQPage, PrivacyPolicyPage, TermsPage, OurTeamPage, OurClientsPage, AwardsPage,
  ServiceHologramDetailPage, ServiceTafetaDetailPage, NotFoundPage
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