import { Phone, Mail, Clock, User } from 'lucide-react'
import { headerData } from '../data/navigation'
import Navbar from './Navbar'

export default function Header({ data = headerData }) {
  const { smallText, hours, hotline, supportEmail } = data

  return (
    <div className="fixed top-0 left-0 right-0 bg-amber-500 text-white text-xs z-50 h-10">
      <div className="max-w-7xl mx-auto px-4 py-2 h-full">
        <div className="hidden lg:flex items-center justify-between gap-4">
          {/* Left */}
          <div className="flex items-center gap-2">
            <User size={14} />
            <span>{smallText}</span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{hours}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>Hotline: {hotline}</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>Support: {supportEmail}</span>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet version */}
        <div className="lg:hidden flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs">
            <User size={12} />
            <span className="truncate">{smallText}</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <Phone size={12} />
              <span>{hotline}</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail size={12} />
              <span className="hidden sm:inline">{supportEmail}</span>
            </div>
          </div>
        </div>
      </div>
      <Navbar data={data.navbarData} />
    </div>
  )
}
