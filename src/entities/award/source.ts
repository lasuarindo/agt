import { Trophy, BadgeCheck, Globe, Award as AwardIcon } from 'lucide-react'
import type { Award } from './model'

// ============================================================================
// AWARDS DATA - AuthenticGuards
// ============================================================================
// Raw base content. `icon` keeps lucide values (Trophy, BadgeCheck, Globe, Award)
// and `gradient` is retained for compatible rendering; output unchanged.
// Pending removal of lucide `icon` + `gradient` once `shared/ui` mapping
// (`getAwardIcon` / `getAwardGradient`) fully replaces per-item presentation.
export const AwardsData: Award[] = [
  {
    id: 'award-2017-echelon',
    year: '2017',
    title: 'Top 100 Startup Asia Pacific',
    organizer: 'Echelon Asia Summit',
    category: 'achievement',
    description: 'Dipilih sebagai salah satu dari 100 startup paling menjanjikan di kawasan Asia Pacific, membuktikan validasi teknologi di kancah internasional.',
    icon: Trophy,
    gradient: 'from-amber-400 to-amber-600',
    featured: true
  },
  {
    id: 'achievement-2018-indigo',
    year: '2018',
    title: 'Alumni Indigo Creative Nation',
    organizer: 'Telkom Group',
    category: 'achievement',
    description: 'Lulus dari program inkubasi bisnis Telkom Group, menandai kesiapan produk dan layanan untuk diluncurkan ke pasar yang lebih luas.',
    icon: BadgeCheck,
    gradient: 'from-blue-500 to-blue-700',
    featured: false
  },
  {
    id: 'achievement-2018-viisa',
    year: '2018',
    title: 'Alumni Vietnam Innovative Startup Accelerator',
    organizer: 'Vietnam Innovative Startup Accelerator (VIISA)',
    category: 'achievement',
    description: 'Menyelesaikan program akselerator startup internasional yang prestisius di Vietnam, memperluas jaringan dan wawasan bisnis di tingkat Asia Tenggara.',
    icon: Globe,
    gradient: 'from-[#C5A059] to-[#8C6F3D]',
    featured: false
  },
  {
    id: 'certification-2019-iso',
    year: '2019',
    title: 'Adopsi Standar ISO/IEC 18004:2015',
    organizer: 'International Organization for Standardization',
    category: 'certification',
    description: 'Mengadopsi standar internasional sebagai rujukan spesifikasi teknis utama dalam pengembangan QR code Authentic Guards.',
    icon: AwardIcon,
    gradient: 'from-emerald-500 to-emerald-700',
    featured: true
  }
  
  // {
  //   id: 'award-2019-innovation',
  //   year: '2019',
  //   title: 'Best Anti-Counterfeiting Innovation',
  //   organizer: 'Indonesia Technology Awards',
  //   category: 'innovation',
  //   description: 'Penghargaan untuk inovasi terbaik dalam teknologi anti-pemalsuan produk.',
  //   icon: Star,
  //   gradient: 'from-purple-500 to-purple-700',
  //   featured: false
  // },
  // {
  //   id: 'award-2020-partnership',
  //   year: '2020',
  //   title: 'Strategic Partnership Award',
  //   organizer: 'ASEAN Business Forum',
  //   category: 'partnership',
  //   description: 'Pengakuan atas kemitraan strategis lintas negara di kawasan ASEAN.',
  //   icon: Target,
  //   gradient: 'from-emerald-500 to-emerald-700',
  //   featured: false
  // },
  // {
  //   id: 'award-2022-recognition',
  //   year: '2022',
  //   title: 'Top Security Solution Provider',
  //   organizer: 'Tech in Asia',
  //   category: 'recognition',
  //   description: 'Diakui sebagai penyedia solusi keamanan produk terkemuka di Indonesia.',
  //   icon: Crown,
  //   gradient: 'from-rose-500 to-rose-700',
  //   featured: true
  // }
]
