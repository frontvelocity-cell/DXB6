import Link from 'next/link'
import { Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Left side - Legal links */}
          <div className="flex items-center space-x-6">
            <Link
              href="/terms"
              className="text-dxb-gold hover:text-yellow-400 transition-colors text-sm"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="text-dxb-gold hover:text-yellow-400 transition-colors text-sm"
            >
              Privacy Policy
            </Link>
          </div>

          {/* Right side - Social media */}
          <div className="flex items-center space-x-4">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dxb-gold hover:text-yellow-400 transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer