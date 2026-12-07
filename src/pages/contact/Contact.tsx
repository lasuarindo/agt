import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getOfficesData, type OfficeProps } from '@/entities/offices'
import HeroContactSection from '@/pages/contact/sections/HeroContactSection'
import OfficeSelectSection from '@/pages/contact/sections/OfficeSelectSection'
import OfficeSelectedContactSection from '@/pages/contact/sections/OfficeSelectedContactSection'
import ContactFormSection from '@/pages/contact/sections/ContactFormSection'
import OfficeSelectedDetailSection from '@/pages/contact/sections/OfficeSelectedDetailSection'
import OfficeSelectedSocialSection from '@/pages/contact/sections/OfficeSelectedSocialSection'
import FAQSection from '@/pages/contact/sections/FAQSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ContactPage() {
  const { t } = useTranslation('contact')
  const offices = useMemo(() => getOfficesData(t), [t])
  const [activeOfficeId, setActiveOfficeId] = useState<string>(offices[0].id)
  const activeOffice = offices.find(o => o.id === activeOfficeId) ?? offices[0]
  const setActiveOffice = (office: OfficeProps) => setActiveOfficeId(office.id)

  return (
    <>
      <HeroContactSection />
      <OfficeSelectSection
        activeOffice={activeOffice}
        setActiveOffice={setActiveOffice}
        offices={offices}
      />
      <OfficeSelectedContactSection activeOffice={activeOffice} />
      <OfficeSelectedDetailSection activeOffice={activeOffice} />
      <OfficeSelectedSocialSection activeOffice={activeOffice} />
      <div id="contact-form">
        <ContactFormSection activeOffice={activeOffice} />
      </div>
      <FAQSection />
    </>
  )
}