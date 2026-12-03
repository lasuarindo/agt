import { logodev } from '@/shared/lib/image'
import type { Supporter } from './model'

// ============================================================================
// SUPPORTERS DATA - AuthenticGuards
// ============================================================================
/**
 * Raw base content (Indonesian defaults); i18n applied in `adapter.ts`.
 * Pure data: no lucide values. `logodev` (`@/shared/lib/image`; not renamed) builds
 * `logo`; `contributions` carry no injected `icon` (`Contribution.icon` stays
 * compatible; rendering maps icons in `src/shared/ui`, not an entity rule).
 * `gradient`, `accentBorder`, `iconBg`, `iconColor` retained for compatible
 * rendering. NOTE: `SupportersData` + raw `logodev` + `contributions` pending
 * removal; kept raw for now. Output unchanged.
 */
export const SupportersData: Supporter[] = [
  {
    id: 'telkom-indonesia',
    name: 'Telkom Indonesia',
    tagline: 'Technology Partner',
    initial: 'T',
    gradient: 'from-blue-500 to-blue-700',
    logo: logodev('telkom.co.id'),
    category: 'technology',
    since: '2017',
    description: 'Telkom Indonesia sebagai BUMN telekomunikasi terbesar mendukung pengembangan infrastruktur teknologi dan konektivitas untuk solusi autentikasi produk kami.',
    contributions: [
      {
        title: 'Infrastruktur Cloud',
        description: 'Penyediaan server & bandwidth'
      },
      {
        title: 'Jaringan Nasional',
        description: 'Konektivitas ke seluruh Indonesia'
      },
      {
        title: 'Keamanan Data',
        description: 'Standar keamanan enterprise-grade'
      },
      {
        title: 'Akses Pasar',
        description: 'Jaringan 150M+ pelanggan'
      }
    ],
    accentBorder: 'border-blue-200',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    website: 'https://telkom.co.id',
    featured: true
  },
  {
    id: 'indigo-creative-nation',
    name: 'Indigo Creative Nation',
    tagline: 'Business Incubator',
    initial: 'I',
    gradient: 'from-purple-500 to-pink-500',
    logo: logodev('indigo.id'),
    category: 'incubator',
    since: '2017',
    description: 'Program inkubasi dari Telkom Group yang membantu pengembangan bisnis startup kreatif Indonesia melalui mentoring, networking, dan akses pendanaan.',
    contributions: [
      {
        title: 'Mentoring Bisnis',
        description: 'Bimbingan dari para expert'
      },
      {
        title: 'Innovation Lab',
        description: 'Akses fasilitas R&D'
      },
      {
        title: 'Networking',
        description: 'Koneksi ke berbagai startup kreatif'
      },
      {
        title: 'Market Access',
        description: 'Bantuan go-to-market strategy'
      }
    ],
    accentBorder: 'border-purple-200',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    website: 'https://indigo.id',
    featured: true
  },
  {
    id: 'viisa-accelerator',
    name: 'VIISA',
    tagline: 'Startup Accelerator',
    initial: 'V',
    gradient: 'from-[#1A1F71] to-[#F7B600]',
    logo: logodev('viisa.vn'),
    category: 'accelerator',
    since: '2018',
    description: 'Vietnam Innovative Startup Accelerator - program akselerator internasional yang membantu ekspansi regional dan akses ke pasar Asia Tenggara.',
    contributions: [
      {
        title: 'Akselerasi Bisnis',
        description: 'Program intensif 6 bulan'
      },
      {
        title: 'Ekspansi ASEAN',
        description: 'Akses ke 5 negara Asia Tenggara'
      },
      {
        title: 'Investment Ready',
        description: 'Persiapan untuk funding round'
      },
      {
        title: 'Global Exposure',
        description: 'Demo day internasional'
      }
    ],
    accentBorder: 'border-amber-200',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    website: 'https://viisa.vn',
    featured: true
  }
]
