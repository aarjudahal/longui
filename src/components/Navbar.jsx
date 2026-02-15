import React, { useState } from "react"
import { useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { navbarData } from "../data/navigation"
import bluepart from "../assets/images/nav2.png"

export default function Navbar({ data = navbarData }) {
  const { logo, brandSubtitle, links, cta } = data
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="flex max-w-[2000px] bg-white shadow-md  mx-auto relative">
      
      {/* MAIN NAVBAR */}
      <div className="grid grid-cols-3 w-full items-center mx-auto h-15 ">
       <LeftSection logo={logo} brandSubtitle={brandSubtitle} />
       <MiddleSection links={links}/>
       <RightSection />
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-4 ml-auto"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X size={24} className="text-gray-700" />
          ) : (
            <Menu size={24} className="text-gray-700" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
       <MobileMenu links={links} cta={cta} location={location} setMenuOpen={setMenuOpen} />
      )}
    </nav>
  )
}

const LeftSection=({ logo, brandSubtitle }) => {
  return (
 <div className="flex gap-3 w-full px-4 ml-10">
          {logo && (
            <img
              src={logo}
              alt="logo"
              className="h-8 sm:h-10 lg:h-12 w-auto"
            />
          )}
          <div className="hidden sm:block">
            <p className="font-bold text-sm">
              <span className="text-gray-900">MONA</span>
              <span className="text-purple-600">.Media</span>
            </p>
            <p className="text-xs text-gray-500">
              {brandSubtitle}
            </p>
          </div>
        </div>
      )}
const MobileMenu = ({ links, cta, location, setMenuOpen }) =>{
return(
<div className="md:hidden  border-t absolute w-full z-50">
          <div className="px-4 py-4 space-y-3">
            {links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className={`block text-sm ${
                  location.pathname === link.href
                    ? "text-yellow-500"
                    : "text-gray-700"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href={cta.href}
              className="block text-center bg-blue-700 text-white text-sm py-2 rounded"
              onClick={() => setMenuOpen(false)}
            >
              {cta.label}
            </a>
          </div>
        </div>
)
} 
const MiddleSection=({ links }) => {
  return (
     <div className="hidden w-full md:flex items-center gap-10  ">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className={`text-sm font-normal transition-colors ${
                location.pathname === link.href
                  ? "text-yellow-500"
                  : "text-gray-700"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
  )
}
const RightSection=() => {
  return (
     <div className=" hidden md:block flex-1">
          <img
            src={bluepart}
            alt="bluepart"
            className="h-[60px] w-full object-cover"
          />
        </div>
    )}