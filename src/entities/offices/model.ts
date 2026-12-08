export type SocialPlatform =
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'tiktok'
  | 'youtube'
  | 'telegram'
  | string // Flexible untuk platform baru di masa depan

export interface SocialMedia {
  platform: SocialPlatform
  username: string  // @username atau nomor
  url: string       // Link lengkap
  label?: string    // Custom label (opsional)
}

export interface OperatingHours {
  day: string
  hours: string
  isClosed?: boolean
}

export interface OfficeProps {
  id: string
  type: 'hq' | 'branch' | 'regional'
  city: string
  country: string
  countryName: string
  label: string
  address: string
  email: string
  phone: string
  phoneDisplay: string
  phoneLink: string
  mapsUrl: string
  description: string
  timezone?: string

  operatingHours: OperatingHours[]
  holidays: string[]
  notes?: string

  socialMedia?: SocialMedia[]
}
