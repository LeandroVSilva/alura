import { render, screen } from '@testing-library/react'
import { Heading } from './Heading'

describe('Heading', () => {
  it('renders the requested heading level', () => {
    render(
      <>
        <Heading>Login</Heading>
        <Heading level={2}>Seção</Heading>
      </>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Seção' })).toBeInTheDocument()
  })
})
