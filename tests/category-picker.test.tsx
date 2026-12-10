import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { CategoryPicker } from '@/pages/contact/sections/form/fields'
import { CONTACT_CATEGORIES } from '@/pages/contact/sections/form/categories'

describe('CategoryPicker', () => {
  it('exposes exactly the active category as pressed', () => {
    render(<CategoryPicker value="sales" onChange={() => {}} />)

    const pressed = screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-pressed'))

    expect(pressed).toHaveLength(CONTACT_CATEGORIES.length)
    expect(pressed).toEqual(CONTACT_CATEGORIES.map((category) => String(category.value === 'sales')))
  })

  it('reports the clicked category', () => {
    const onChange = vi.fn()
    render(<CategoryPicker value="general" onChange={onChange} />)

    fireEvent.click(screen.getAllByRole('button')[2])

    expect(onChange).toHaveBeenCalledWith(CONTACT_CATEGORIES[2].value)
  })
})
