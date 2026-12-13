import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from './routes'
import { expectNoA11yViolations } from './test/a11y'

describe('App routes', () => {
  it('redirects / to the login page', async () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/'] })
    render(<RouterProvider router={router} />)

    expect(await screen.findByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/login')
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
    expect(document.title).toBe('Login | Code Connect')
  })

  it('renders the sign-up page at /cadastro', async () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/cadastro'] })
    render(<RouterProvider router={router} />)

    expect(await screen.findByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cadastrar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
    expect(document.title).toBe('Cadastro | Code Connect')
  })

  it.each([
    ['/login', 'Login'],
    ['/cadastro', 'Cadastro'],
  ])('renders %s with no WCAG A/AA violations', async (path, title) => {
    const router = createMemoryRouter(routes, { initialEntries: [path] })
    render(<RouterProvider router={router} />)
    await screen.findByRole('heading', { level: 1, name: title })

    // jsdom does not load index.html (lang, <title>): those are checked in e2e/
    await expectNoA11yViolations(document.body)
  })
})
