import { render, screen, fireEvent } from '@testing-library/react'
import FAQPage from '@/app/page'

describe('FAQ Page', () => {
  it('renders the main heading', () => {
    render(<FAQPage />)
    expect(screen.getByText('QUESTIONS WE OFTEN GET FROM OUR CUSTOMERS')).toBeInTheDocument()
  })

  it('renders FAQ questions', () => {
    render(<FAQPage />)
    expect(screen.getByText(/Does making a booking with Al Majlis guarantee/)).toBeInTheDocument()
    expect(screen.getByText(/Why is there a need for the passenger to pre-register/)).toBeInTheDocument()
  })

  it('expands FAQ item when clicked', () => {
    render(<FAQPage />)
    const firstQuestion = screen.getByText(/Does making a booking with Al Majlis guarantee/)
    fireEvent.click(firstQuestion)
    
    expect(screen.getByText(/Yes, making a confirmed booking with Al Majlis guarantees/)).toBeInTheDocument()
  })

  it('collapses FAQ item when clicked again', () => {
    render(<FAQPage />)
    const firstQuestion = screen.getByText(/Does making a booking with Al Majlis guarantee/)
    
    // Expand
    fireEvent.click(firstQuestion)
    expect(screen.getByText(/Yes, making a confirmed booking with Al Majlis guarantees/)).toBeInTheDocument()
    
    // Collapse
    fireEvent.click(firstQuestion)
    expect(screen.queryByText(/Yes, making a confirmed booking with Al Majlis guarantees/)).not.toBeInTheDocument()
  })
})