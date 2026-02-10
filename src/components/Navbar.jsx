import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { navbarData } from '../data/navigation'

export default function Navbar({ data = navbarData }) {
  const { logo, brandSubtitle, links, cta } = data
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed left-0 right-0 bg-white shadow-md z-40" style={{ top: '40px' }}>
      <div className="max-w-7xl mx-auto h-15">
        <div className="flex items-center justify-between px-2 sm:px-4 lg:px-8 py-1 sm:py-2">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-1 sm:gap-3 ">
            {logo && (
              <img src={logo} alt="logo" className="h-8 sm:h-10 lg:h-12 w-auto" />
            )}
            <div className="hidden sm:block ">
              <p className="font-bold text-xs sm:text-sm lg:text-base">
                <span className="text-gray-900">MONA</span>
                <span className="text-purple-600">.Media</span>
              </p>
              <p className="text-xs text-gray-500 truncate">
                {brandSubtitle}
              </p>
            </div>
          </div>
          

          {/* Center: Menu Links (Hidden on mobile, Visible on md+) */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-8">
            {links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className={`text-xs sm:text-sm lg:text-base font-normal transition-colors ${
                  location.pathname === link.href
                    ? 'text-yellow-500'
                    : 'text-gray-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          </div>

      <div>
          {/* Right: CTA Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* CTA Button - Hidden on small screens, visible on sm+ */}
            <div className="hidden sm:flex items-center relative">
              <a
                href={cta.href}
                className="relative inline-flex items-center bg-red-700 text-white px-3 sm:px-6 lg:px-10 py-2.5 sm:py-2 lg:py-3 text-xs sm:text-sm font-medium transition-colors"
              >
                <span className="whitespace-nowrap hidden sm:inline text-xs">{cta.label}</span>
              </a>
              {/* Slanted wedge on the left */}
              <div
                className="absolute right-full top-0 bottom-0 w-12 sm:w-16 lg:w-20 h-full bg-amber-700 "
                style={{
                  clipPath: 'polygon(100% 0%, 0% 0%, 100% 100%, 100% 100%)',
                }}
              >
                <svg width="130" height="150" viewBox="0 0 24 24" fill="none" stroke="#1a4bc3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
              {/* Circular phone icon */}
              <div className="absolute right-full top-1/2 -translate-y-1/2 translate-x-1/2 bg-white rounded-full p-1 sm:p-2 shadow-lg border-2 border-blue-700 flex items-center justify-center">
                <Phone size={12} className="text-blue-700" />
              </div>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1 sm:p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-gray-50 absolute top-full left-0 right-0 z-50 max-h-96 overflow-y-auto">
            <div className="px-3 sm:px-4 py-3 space-y-2">
              {links.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className={`block text-sm font-normal py-2 transition-colors ${
                    location.pathname === link.href
                      ? 'text-yellow-500'
                      : 'text-gray-700'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={cta.href}
                className="block mt-2 text-center bg-blue-700 text-white text-xs py-2 rounded font-normal"
                onClick={() => setMenuOpen(false)}
              >
                {cta.label}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
