import { afterEach, describe, expect, it } from 'vitest'
import { act, render } from '@testing-library/react'
import { createMemoryRouter, Outlet, RouterProvider } from 'react-router'
import { Seo } from '@/shared/seo/Seo'
import { useNoindex } from '@/shared/seo/use-noindex'

function Layout() {
  return (
    <>
      <Seo />
      <Outlet />
    </>
  )
}

function NoindexProbe() {
  useNoindex()
  return <p>not found</p>
}

function renderAt(pathname: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <p>home</p> },
          { path: 'about', element: <p>about</p> },
          { path: '*', element: <NoindexProbe /> },
        ],
      },
    ],
    { initialEntries: [pathname] },
  )
  render(<RouterProvider router={router} />)
  return router
}

const canonical = () => document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
const ogUrl = () => document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')
const robots = () => document.head.querySelector('meta[name="robots"]')?.getAttribute('content')

describe('Seo', () => {
  afterEach(() => {
    document.head
      .querySelectorAll('link[rel="canonical"], meta[property="og:url"], meta[name="robots"]')
      .forEach((el) => el.remove())
  })

  it('points canonical and og:url at the current route', () => {
    renderAt('/about')

    expect(canonical()).toBe('https://authenticguards.com/about')
    expect(ogUrl()).toBe('https://authenticguards.com/about')
    expect(robots()).toBeUndefined()
  })

  it('keeps the root URL for the home page', () => {
    renderAt('/')

    expect(canonical()).toBe('https://authenticguards.com/')
    expect(ogUrl()).toBe('https://authenticguards.com/')
  })

  it('marks unmatched routes as noindex until the next page', async () => {
    const router = renderAt('/does-not-exist')

    expect(robots()).toBe('noindex, follow')

    await act(async () => {
      await router.navigate('/about')
    })

    expect(robots()).toBeUndefined()
  })
})
