'use client'

import { useState } from 'react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigationItems = [
    { name: 'HOME', href: '/', active: false },
    { name: 'PACKAGES', href: '/packages', active: false },
    { name: 'PARTNERS', href: '/partners', active: false },
    { name: 'FAQS', href: '/faq', active: true },
    { name: 'CONTACT', href: '/contact', active: false },
    { name: 'العربية', href: '/ar', active: false }
  ]

  return (
    <header className="bg-black border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-dxb-gold font-bold text-lg md:text-xl">
              DXB VIP LOUNGE SERVICE
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-dxb-gold ${
                  item.active ? 'text-dxb-gold' : 'text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Book Now Button */}
          <div className="hidden md:block">
            <Link
              href="/book"
              className="bg-dxb-gold text-black px-6 py-2 rounded font-medium hover:bg-yellow-400 transition-colors"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-dxb-gold transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-800">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-sm font-medium transition-colors hover:text-dxb-gold ${
                    item.active ? 'text-dxb-gold' : 'text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/book"
                className="block w-full text-center bg-dxb-gold text-black px-3 py-2 rounded font-medium hover:bg-yellow-400 transition-colors mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                BOOK NOW
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header