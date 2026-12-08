import FormSheet from '@/pages/contact/sections/form/FormSheet'

/**
 * Contact form on `/contact`. Variant E (refactor) was chosen from the dev
 * preview; `FormSheet` owns the layout, validation, draft and the API submit.
 */
export default function ContactFormSection({ id = 'contact-form' }: { id?: string } = {}) {
  return <FormSheet id={id} />
}
