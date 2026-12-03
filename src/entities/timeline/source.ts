import { Rocket, Trophy, Globe, Lightbulb, BadgeCheck, Zap } from 'lucide-react'
import type { TimelineItem } from './model'

// ============================================================================
// TIMELINE DATA
// ============================================================================

/**
 * Data timeline utama - Perjalanan Authentic Guards
 *
 * Raw base content (Indonesian defaults); i18n applied in `adapter.ts`.
 *
 * NOTE: `icon` stores `lucide-react` VALUES here (not type-only). The `model`
 * only references `LucideIcon` as a type. Moving icon mapping out of `source`
 * (lucide removal) is pending; rendered output is unchanged for now.
 */
export const timelineData: TimelineItem[] = [
  {
    year: '2017',
    quarter: 'Q2',
    title: 'Berdiri',
    desc: 'PT. Autentikasi Garda Teknologi didirikan dengan visi menjadi pelopor sistem anti-counterfeit dan keamanan produk terpercaya di Indonesia.',
    highlight: true,
    icon: Rocket,
    category: 'milestone',
    tags: ['Pendiri', 'Bandung']
  },
  {
    year: '2017',
    quarter: 'Q3',
    title: 'Top 100 Startup Asia Pacific',
    desc: 'Meraih penghargaan Top 100 Startup Asia Pacific di Echelon Asia Summit, membuktikan potensi dan validasi teknologi kami di kancah internasional.',
    highlight: true,
    icon: Trophy,
    category: 'achievement',
    tags: ['International', 'Award', 'Echelon']
  },
  {
    year: '2017',
    quarter: 'Q3',
    title: 'Join Indigo',
    desc: 'Resmi bergabung dengan program Indigo Creative Nation dari Telkom Group sebagai langkah awal inkubasi bisnis dan pengembangan produk.',
    icon: Lightbulb,
    category: 'partnership',
    tags: ['Telkom Group', 'Incubator']
  },
  {
    year: '2017',
    quarter: 'Q4',
    title: 'Inkubasi Indigo',
    desc: 'Menjalani masa inkubasi intensif untuk mematangkan model bisnis, validasi pasar, dan pengembangan teknologi inti bersama para mentor ahli.',
    icon: Lightbulb,
    category: 'partnership',
    tags: ['Incubator', 'Development']
  },
  {
    year: '2018',
    quarter: 'Q3',
    title: 'Alumni Indigo Creative Nation',
    desc: 'Lulus dari program inkubasi Indigo Creative Nation dengan produk yang siap diluncurkan ke pasar, didukung oleh jaringan ekosistem yang kuat.',
    icon: BadgeCheck,
    highlight: true,
    category: 'achievement',
    tags: ['Graduate', 'Telkom Group']
  },
  {
    year: '2018',
    quarter: 'Q4',
    title: 'Alumni VIISA',
    desc: 'Menjadi bagian dari Vietnam Innovative Startup Accelerator (VIISA), memperluas jaringan, validasi, dan wawasan startup di tingkat Asia Tenggara.',
    icon: Globe,
    highlight: true,
    category: 'achievement',
    tags: ['Accelerator', 'Vietnam', 'ASEAN']
  },
  {
    year: '2018',
    quarter: 'Q4',
    title: 'Ekspansi Produk',
    desc: 'Meluncurkan teknologi kode keamanan generasi terbaru yang terintegrasi dengan sistem database real-time untuk verifikasi keaslian produk yang lebih akurat.',
    highlight: true,
    icon: Zap,
    category: 'technology',
    tags: ['Product Launch', 'Security', 'Real-time']
  },
  {
    year: '2019',
    quarter: 'Q2',
    title: 'Adopsi Standar ISO 18004:2015',
    desc: 'Mengadopsi standar internasional ISO/IEC 18004:2015 sebagai rujukan spesifikasi teknis utama dalam pengembangan QR code Authentic Guards.',
    icon: BadgeCheck,
    highlight: true,
    category: 'achievement',
    tags: ['Licensed', 'International Standard', 'ISO']
  }
]
