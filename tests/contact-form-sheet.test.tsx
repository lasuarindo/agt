import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import FormSheet from '@/pages/contact/sections/form/FormSheet'

describe('FormSheet success state', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    window.localStorage.clear()
  })

  it('flushes the fields, re-enables the button and lets the callout be dismissed', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))

    render(
      <MemoryRouter>
        <FormSheet />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByLabelText(/nama lengkap/i), { target: { value: 'Rina' } })
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'rina@example.com' } })
    fireEvent.change(screen.getByLabelText(/^pesan/i), { target: { value: 'Halo, ini pesan uji.' } })
    fireEvent.click(screen.getByRole('button', { name: /kirim pesan/i }))

    await waitFor(() => expect(screen.getByText('Pesan Terkirim!')).toBeInTheDocument())

    expect((screen.getByLabelText(/nama lengkap/i) as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText(/^pesan/i) as HTMLTextAreaElement).value).toBe('')
    expect(screen.getByRole('button', { name: /kirim pesan/i })).toBeEnabled()

    fireEvent.click(screen.getByRole('button', { name: /tutup/i }))
    await waitFor(() => expect(screen.queryByText('Pesan Terkirim!')).not.toBeInTheDocument())
  })
})
