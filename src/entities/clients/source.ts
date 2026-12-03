import { logodev } from '@/utils/image'
import { getClientGradient } from '@/shared/ui/clients-gradient'
import type { Client, ClientCategoryDetail } from './model'

/** Raw base content (Indonesian defaults); i18n applied in `adapter.ts`. */
export const ClientCategoryData: ClientCategoryDetail[] = [
  {
    id: 'all',
    label: 'Semua Industri',
    description: 'Tampilkan semua klien dari berbagai industri'
  },
  {
    id: 'fnb',
    label: 'F&B',
    description: 'Food & Beverage, vaping, minuman, dan kuliner'
  },
  {
    id: 'vaporize',
    label: 'Vaporize',
    description: 'Produk vaping dan rokok elektronik'
  },
  {
    id: 'fashion',
    label: 'Fashion',
    description: 'Pakaian, sepatu, aksesoris, dan sportswear'
  },
  {
    id: 'beauty',
    label: 'Kecantikan',
    description: 'Kosmetik, skincare, dan produk perawatan diri'
  },
  {
    id: 'tech',
    label: 'Teknologi',
    description: 'Gadget, elektronik, dan perangkat teknologi'
  },
  {
    id: 'health',
    label: 'Kesehatan',
    description: 'Obat-obatan, suplemen, dan produk kesehatan'
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    description: 'Barang mewah, gaya hidup, dan produk premium'
  },
  {
    id: 'automotive',
    label: 'Otomotif',
    description: 'Kendaraan, spare parts, dan aksesoris otomotif'
  },
  {
    id: 'education',
    label: 'Pendidikan',
    description: 'Institusi pendidikan, kursus, dan pelatihan'
  },
  {
    id: 'merchandise',
    label: 'Merchandise',
    description: 'Produk merchandise dan promosi'
  },
  {
    id: 'custom',
    label: 'Industri Lainnya',
    description: 'Klien dari industri yang tidak termasuk dalam kategori di atas'
  }
]

export const ClientsData: Client[] = [
  // ============================================================
  // FASHION
  // ============================================================
  {
    id: 'moruka',
    name: 'Moruka',
    industry: 'Fashion',
    category: 'fashion',
    since: '2019',
    description: 'Brand fashion dan apparel',
    location: '-',
    gradient: getClientGradient('fashion')
  },
  {
    id: 'sabichi',
    name: 'Sabichi',
    industry: 'Fashion',
    category: 'fashion',
    since: '2017',
    description: 'Brand fashion dan lifestyle',
    location: '-',
    gradient: getClientGradient('fashion')
  },
  {
    id: 'moneylaundry',
    name: 'Money Laundry',
    industry: 'Fashion',
    category: 'fashion',
    since: '2017',
    description: 'Brand fashion dan apparel',
    location: '-',
    gradient: getClientGradient('fashion')
  },

  // ============================================================
  // BEAUTY
  // ============================================================
  {
    id: 'byhers',
    name: 'BYHERS',
    industry: 'Kecantikan',
    category: 'beauty',
    since: '2020',
    description: 'Brand kosmetik dan perawatan diri',
    location: '-',
    gradient: getClientGradient('beauty')
  },
  {
    id: 'adeeva',
    name: 'Adeeva',
    industry: 'Kecantikan',
    category: 'beauty',
    since: '2019',
    description: 'Brand skincare dan perawatan kulit',
    location: '-',
    gradient: getClientGradient('beauty')
  },

  // ============================================================
  // TECHNOLOGY
  // ============================================================
  {
    id: 'merz',
    name: 'Merz',
    industry: 'Teknologi',
    category: 'tech',
    since: '-',
    description: 'Perusahaan teknologi dan perangkat medis',
    location: '-',
    logo: logodev('merzaesthetics.com'),
    gradient: getClientGradient('tech')
  },
  {
    id: 'ultherapy',
    name: 'Ultherapy',
    industry: 'Teknologi & Kesehatan',
    category: 'tech', // atau 'health'? Karena termasuk di kedua kategori
    since: '-',
    description: 'Teknologi perawatan kulit berbasis ultrasound',
    location: '-',
    logo: logodev('ultherapy.com'),
    gradient: getClientGradient('tech')
  },

  // ============================================================
  // HEALTH
  // ============================================================
  {
    id: 'ultherapy-health',
    name: 'Ultherapy',
    industry: 'Kesehatan',
    category: 'health',
    since: '-',
    description: 'Perawatan kesehatan dan estetika',
    location: '-',
    logo: logodev('ultherapy.com'),
    gradient: getClientGradient('health')
  },

  // ============================================================
  // MERCHANDISE
  // ============================================================
  {
    id: 'xtc',
    name: 'XTC Indonesia',
    industry: 'Merchandise',
    category: 'merchandise',
    since: '2019',
    description: 'Produk merchandise dan promosi',
    location: '-',
    gradient: getClientGradient('merchandise')
  },
  {
    id: '234sc',
    name: '234 SC',
    industry: 'Merchandise',
    category: 'merchandise',
    since: '2019',
    description: 'Produk merchandise dan koleksi',
    location: '-',
    gradient: getClientGradient('merchandise')
  },

  // ============================================================
  // VAPORIZE / VAPING
  // ============================================================
  {
    id: 'juicenation',
    name: 'JuiceNation',
    industry: 'Vaping',
    category: 'vaporize',
    since: '2019',
    description: 'Brand liquid vape dan aksesoris',
    location: '-',
    gradient: getClientGradient('vaporize')
  },
]
