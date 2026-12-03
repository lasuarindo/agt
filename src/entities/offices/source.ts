import type { OfficeProps } from './model'

export const OfficesData: OfficeProps[] = [
  {
    id: 'jakarta',
    type: 'hq',
    city: 'Jakarta',
    country: 'ID',
    countryName: 'Indonesia',
    label: 'offices Pusat',
    address: 'District 8 SCBD, Revenue Tower\nJl. Jend. Sudirman kav 52-53\nJakarta Selatan, 12190',
    email: 'info@authenticguards.com',
    phone: '+622139506110',
    phoneDisplay: '+62 21 3950 6110',
    phoneLink: 'tel:+622139506110',
    mapsUrl: 'https://maps.google.com/?q=District+8+SCBD+Revenue+Tower+Jakarta',
    description: 'Pusat operasi dan manajemen AuthenticGuards Indonesia',
    timezone: 'Asia/Jakarta',

    operatingHours: [
      { day: 'Senin - Kamis', hours: '09:00 - 17:00' },
      { day: 'Jumat', hours: '09:00 - 16:30' },
      { day: 'Sabtu - Minggu', hours: 'Tutup', isClosed: true }
    ],
    holidays: [
      'Hari libur nasional Indonesia',
      'Cuti bersama (pengumuman resmi pemerintah)'
    ],
    notes: 'Respon mungkin lebih lambat di hari libur dan akhir pekan',

    // 🆕 Social Media - Jakarta
    socialMedia: [
      // {
      //   platform: 'whatsapp',
      //   username: '+62 812-3456-7890',
      //   url: 'https://wa.me/6281234567890',
      //   label: 'WhatsApp Business'
      // },
      {
        platform: 'instagram',
        username: '@authenticguards',
        url: 'https://instagram.com/authenticguards'
      },
      // {
      //   platform: 'tiktok',
      //   username: '@authenticguards',
      //   url: 'https://tiktok.com/@authenticguards'
      // }
    ]
  },
  {
    id: 'bandung',
    type: 'branch',
    city: 'Bandung',
    country: 'ID',
    countryName: 'Indonesia',
    label: 'offices Cabang',
    address: 'Jl. Tamblong No.46\nKb. Pisang, Kec. Sumur Bandung\nKota Bandung, 40112',
    email: 'info@authenticguards.com',
    phone: '+62224204029',
    phoneDisplay: '+62 22 4204 029',
    phoneLink: 'tel:+62224204029',
    mapsUrl: 'https://maps.google.com/?q=Jl+Tamblong+No+46+Bandung',
    description: 'offices cabang untuk wilayah Jawa Barat',
    timezone: 'Asia/Jakarta',

    operatingHours: [
      { day: 'Senin - Kamis', hours: '09:00 - 17:00' },
      { day: 'Jumat', hours: '09:00 - 16:30' },
      { day: 'Sabtu - Minggu', hours: 'Tutup', isClosed: true }
    ],
    holidays: [
      'Hari libur nasional Indonesia',
      'Cuti bersama (pengumuman resmi pemerintah)'
    ],
    notes: 'Respon mungkin lebih lambat di hari libur dan akhir pekan',

    // 🆕 Social Media - Bandung (Lebih sedikit, fokus lokal)
    socialMedia: [
      // {
      //   platform: 'whatsapp',
      //   username: '+62 812-3456-7891',
      //   url: 'https://wa.me/6281234567891',
      //   label: 'WhatsApp Bandung'
      // },
      {
        platform: 'instagram',
        username: '@authenticguards',
        url: 'https://instagram.com/authenticguards'
      },
    ]
  },
  {
    id: 'singapore',
    type: 'regional',
    city: 'Singapore',
    country: 'SG',
    countryName: 'Singapore',
    label: 'Regional Office',
    address: 'Vision Exchange\n2 Venture Drive\nSingapore, 608526',
    email: 'info@authenticguards.info',
    phone: '+6569149000',
    phoneDisplay: '+65 6914 9000',
    phoneLink: 'tel:+6569149000',
    mapsUrl: 'https://maps.google.com/?q=Vision+Exchange+2+Venture+Drive+Singapore',
    description: 'Hub regional untuk kemitraan strategis di Asia Tenggara',
    timezone: 'Asia/Singapore',

    operatingHours: [
      { day: 'Monday - Friday', hours: '09:00 - 18:00' },
      { day: 'Saturday', hours: '10:00 - 14:00' },
      { day: 'Sunday & Public Holidays', hours: 'Closed', isClosed: true }
    ],
    holidays: [
      'Singapore public holidays',
      'Chinese New Year',
      'Hari Raya Puasa',
      'Deepavali',
      'Christmas Day'
    ],
    notes: 'Response may be slower during weekends and public holidays',

    // 🆕 Social Media - Singapore (International focus)
    socialMedia: [
      // {
      //   platform: 'whatsapp',
      //   username: '+65 6914 9001',
      //   url: 'https://wa.me/6569149001',
      //   label: 'WhatsApp SG'
      // },
      // {
      //   platform: 'twitter',
      //   username: '@AuthenticGuards',
      //   url: 'https://twitter.com/AuthenticGuards'
      // },
      {
        platform: 'instagram',
        username: '@authenticguards',
        url: 'https://instagram.com/authenticguards'
      },
    ]
  }
]
