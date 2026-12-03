import type { OfficeProps, OperatingHours, SocialMedia, SocialPlatform } from './model'
import { OfficesData } from './source'

// Helper functions
export const getOfficeById = (id: string): OfficeProps | undefined => {
  return OfficesData.find(o => o.id === id)
}

export const getHQOffice = (): OfficeProps => {
  return OfficesData.find(o => o.type === 'hq') || OfficesData[0]
}

export const getOfficesByCountry = (country: string): OfficeProps[] => {
  return OfficesData.filter(o => o.country === country)
}

export const getOfficeCountry = () => {
  const seen = new Set();

  return OfficesData.filter(o => {
    if (seen.has(o.country)) return false;
    seen.add(o.country);
    return true;
  }).map(o => ({
    country: o.country,
    countryName: o.countryName,
  }));
}


// export const isOfficeOpen = (office: OfficeProps): boolean => {
//   const now = new Date()
//   const dayOfWeek = now.getDay() // 0 = Sunday, 6 = Saturday

//   // Cek weekend
//   if (dayOfWeek === 0 || dayOfWeek === 6) {
//     return false
//   }

//   // Cek jam operasional (simplified - bisa di-expand dengan timezone handling)
//   const hours = now.getHours()
//   return hours >= 9 && hours < 17
// }

// Helper untuk mendapatkan operating hours yang sedang aktif
// NOTE impurity pending: no-arg calls construct `new Date()`; current behavior preserved. A team-style pure variant would inject `now`.
export const getCurrentOperatingHours = (office: OfficeProps, now: Date = new Date()): OperatingHours | undefined => {
  const dayOfWeek = now.getDay()

  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return office.operatingHours.find(h => h.isClosed)
  }

  return office.operatingHours.find(h => !h.isClosed)
}

export const getSocialByPlatform = (
  office: OfficeProps,
  platform: SocialPlatform
): SocialMedia | undefined => {
  return office.socialMedia?.find(s => s.platform === platform)
}

// Check if office has social media
export const hasSocialMedia = (office: OfficeProps): boolean => {
  return !!(office.socialMedia && office.socialMedia.length > 0)
}

// Get unique platforms across all offices
export const getAllPlatforms = (): SocialPlatform[] => {
  const platforms = new Set<SocialPlatform>()
  OfficesData.forEach(office => {
    office.socialMedia?.forEach(sm => platforms.add(sm.platform))
  })
  return Array.from(platforms)
}
