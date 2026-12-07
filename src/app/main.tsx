import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from '@/app/router/routes'
import { LoadingScreen } from '@/shared/ui/LoadingScreen'
import '@i18n'
import './styles/index.css'

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <Suspense fallback={<LoadingScreen fullScreen label="Memuat AuthenticGuards..." />}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode>,
)
