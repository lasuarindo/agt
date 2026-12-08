import { useTranslation } from 'react-i18next'
import { LoadingScreen } from '@/shared/ui/LoadingScreen'

/**
 * Fallback untuk Suspense di sekitar <Outlet /> (load awal / konten route).
 * Sama dengan loader inisialisasi di main.tsx, hanya lebih pendek.
 */
export default function RouteLoading() {
  const { t } = useTranslation('common')

  return <LoadingScreen label={t('loadingPage')} />
}
