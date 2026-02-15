import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function NewsCard({ article, featured = false }) {
  const { title, category, date, image } = article

  if (featured) {
    return (
      <div className="relative group overflow-hidden rounded-lg shadow-lg h-full min-h-[400px]">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Badge */}
        <div className="absolute top-4 right-4 bg-orange-400 text-white rounded-full p-2.5">
          <ArrowRight size={18} className="-rotate-45" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-xs mb-2 text-gray-300">{date}</p>
          <h3 className="text-lg font-bold mb-2 leading-tight">{title}</h3>
          <p className="text-sm text-gray-300 mb-4">{category}</p>
          <button className="flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative group overflow-hidden rounded-lg shadow-lg h-[195px]">
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      
      {/* Badge */}
      <div className="absolute top-3 right-3 bg-orange-400 text-white rounded-full p-2">
        <ArrowRight size={14} className="-rotate-45" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h3 className="text-sm font-bold mb-1 leading-tight line-clamp-2">{title}</h3>
        <p className="text-xs text-gray-300">{category}</p>
      </div>
    </div>
  )
}