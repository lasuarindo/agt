import { logodev } from '@/shared/lib/image'
import type { MediaCoverage } from './model'

// ============================================================================
// MEDIA COVERAGE DATA - AuthenticGuards (Flexible)
// ============================================================================
/**
 * Raw base content (Indonesian defaults); i18n applied in `adapter.ts`.
 * Raw source keeps `logodev` (`@/shared/lib/image`) + `gradient`.
 * NOTE: `logodev` + `gradient` pending removal; kept raw for now.
 */
export const MediaCoverageData: MediaCoverage[] = [
  // Dengan data lengkap
  {
    id: 'tech-in-asia',
    outlet: 'Tech in Asia',
    outletLogo: logodev('techinasia.com'),
    outletUrl: 'https://techinasia.com',
    title: 'AuthenticGuards: Startup Anti-Counterfeit yang Solusi Teknologi Autentikasi Produk',
    url: 'https://techinasia.com/authenticguards-anti-counterfeit-solution',
    date: '2017-09-15',
    category: 'news',
    language: 'en',
    description: 'Tech in Asia meliput inovasi AuthenticGuards dalam menghadirkan solusi autentikasi produk.',
    featured: true,
    gradient: 'from-blue-500 to-blue-700'
  },

  // Hanya info dasar (tanpa link artikel)
  {
    id: 'e27',
    outlet: 'e27',
    outletLogo: '',
    outletUrl: 'https://e27.co',
    title: 'Indonesian Startup AuthenticGuards Tackles Product Counterfeiting',
    year: '2018',
    category: 'news',
    language: 'en',
    featured: true,
    gradient: 'from-gray-700 to-gray-900',
    notes: 'Artikel tidak ditemukan, hanya ada di proposal'
  },

  // Minimal data
  {
    id: 'dailysocial',
    outlet: 'DailySocial',
    outletLogo: logodev('dailysocial.id'),
    title: 'AuthenticGuards Kembangkan Solusi Autentikasi Produk',
    year: '2018',
    category: 'news',
    language: 'id',
    featured: true
  },

  // Tanpa title, hanya outlet
  {
    id: 'kompas',
    outlet: 'Kompas.com',
    outletLogo: logodev('kompas.com'),
    outletUrl: 'https://kompas.com',
    year: '2019',
    category: 'news',
    language: 'id',
    description: 'Kompas.com memberitakan tentang upaya AuthenticGuards membantu UMKM.',
    featured: true
  },

  // Video feature tanpa link
  {
    id: 'metrotv',
    outlet: 'MetroTV News',
    outletLogo: logodev('metrotvnews.com'),
    title: 'Startup Lokal Kembangkan Teknologi Autentikasi Produk',
    year: '2020',
    category: 'video',
    language: 'id',
    notes: 'Liputan TV, tidak ada link online'
  },

  // Award announcement
  {
    id: 'globe',
    outlet: 'The Jakarta Globe',
    outletLogo: logodev('thejakartaglobe.id'),
    title: 'AuthenticGuards Receives Recognition for Anti-Counterfeit Innovation',
    year: '2020',
    category: 'award',
    language: 'en',
    featured: true
  },

  // Press release
  {
    id: 'republika',
    outlet: 'Republika.co.id',
    outletLogo: '',
    year: '2020',
    category: 'press-release',
    language: 'id'
  },

  // Hanya outlet dan tahun
  {
    id: 'pikiran-rakyat',
    outlet: 'Pikiran Rakyat',
    outletLogo: logodev('pikiran-rakyat.com'),
    year: '2021',
    category: 'news',
    language: 'id'
  },

  // Dengan quote
  {
    id: 'detiknews',
    outlet: 'detikNews',
    outletLogo: logodev('detik.com'),
    title: 'AuthenticGuards Raih recognition Startup Inovatif 2021',
    year: '2021',
    category: 'award',
    language: 'id',
    quote: 'Inovasi dalam autentikasi produk bukan hanya tentang teknologi, tapi tentang melindungi kepercayaan konsumen.',
    featured: true
  }
]
