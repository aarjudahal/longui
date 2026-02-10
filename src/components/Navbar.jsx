import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { navbarData } from '../data/navigation'
import bluepart from '../assets/images/nav2.png'

export default function Navbar({ data = navbarData }) {
  const { logo, brandSubtitle, links, cta } = data
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed left-0 right-0 bg-white shadow-md z-40" style={{ top: '40px' }}>
      <div className="max-w-7xl mx-auto h-15">
        <div className="flex items-center justify-between px-2 sm:px-4 lg:px-8 py-1 sm:py-2">
          {/* LEFT: Logo + Brand */}
          <div className="flex items-center gap-1 sm:gap-3">
            {logo && (
              <img src={logo} alt="logo" className="h-8 sm:h-10 lg:h-12 w-auto" />
            )}
            <div className="hidden sm:block">
              <p className="font-bold text-xs sm:text-sm lg:text-base">
                <span className="text-gray-900">MONA</span>
                <span className="text-purple-600">.Media</span>
              </p>
              <p className="text-xs text-gray-500 truncate">
                {brandSubtitle}
              </p>
            </div>
          </div>

          {/* CENTER: Menu Links (Hidden on mobile, Visible on md+) */}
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

          {/* RIGHT: Blue image + Hamburger Menu Button */}
          <div className="flex items-center gap-2">
            {/* Blue banner (Desktop only) */}
            <div className="hidden md:block">
              <img src={bluepart} alt="bluepart" className="h-[53px] w-auto" />
            </div>

            {/* Hamburger Menu Button (Mobile) */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center p-2"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>
          </div>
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
      
    </nav>
  )
}
