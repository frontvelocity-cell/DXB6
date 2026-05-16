import { render, screen } from '@testing-library/react'
import Header from '@/components/Header'

describe('Header', () => {
  it('renders the logo', () => {
    render(<Header />)
    expect(screen.getByText('DXB VIP LOUNGE SERVICE')).toBeInTheDocument()
  })

  it('renders navigation items', () => {
    render(<Header />)
    expect(screen.getByText('HOME')).toBeInTheDocument()
    expect(screen.getByText('PACKAGES')).toBeInTheDocument()
    expect(screen.getByText('PARTNERS')).toBeInTheDocument()
    expect(screen.getByText('FAQS')).toBeInTheDocument()
    expect(screen.getByText('CONTACT')).toBeInTheDocument()
  })

  it('renders book now button', () => {
    render(<Header />)
    expect(screen.getByText('BOOK NOW')).toBeInTheDocument()
  })
})