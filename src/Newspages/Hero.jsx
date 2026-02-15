import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Layout from '../layout/Layout'
import {ArrowRight} from 'lucide-react'
import mainpage from '../assets/images/newsmain.jpeg'

export default function Hero(){
// ({ title = "News", breadcrumb = ["Home", "News"], backgroundImage }) {
  return (
    // <div 
    //   className="relative h-[300px] w-full lg:h-[400px] lg:w-[1400px] flex items-center justify-center bg-cover bg-center"
    //   style={{
    //     backgroundImage: backgroundImage ? `url('${backgroundImage}')` : "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&h=400&fit=crop')"
    //   }}
    // >
    //   {/* Overlay */}
    //   <div className="absolute inset-0"></div>
      
    //   {/* Content */}
    //   <div className="relative z-10 text-white text-center">
    //     <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        
    //     {/* Breadcrumb */}
    //     <div className="flex items-center justify-center gap-2 text-sm">
    //       {breadcrumb.map((item, index) => (
    //         <React.Fragment key={index}>
    //           <span className={index === breadcrumb.length - 1 ? "text-orange-400" : ""}>
    //             {item}
    //           </span>
    //           {index < breadcrumb.length - 1 && (
    //             <ChevronRight size={16} />
    //           )}
    //         </React.Fragment>
    //       ))}
    //     </div>
    //   </div>
    // </div>
  <div className="flex flex-col w-full">
  {/* 1. Hero Section */}
  <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
    <img
      src={mainpage}
      alt="Airplane"
      className="w-full h-full object-cover"
    />
    {/* Overlay */}
    <div className="absolute inset-0" />

    {/* Text Overlay */}
    <div className="absolute inset-0 flex items-center">
      <Layout>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            News
          </h1>

          <nav className="text-sm md:text-base font-medium text-white/90 mt-4 md:mt-0 flex items-center">
            <Link to="/" className="hover:text-orange-500 cursor-pointer">
              Home
            </Link>
            <span className="mx-2 text-white">
              <ArrowRight size={16} />
            </span>
            <span className="text-orange-500 font-bold uppercase tracking-wider">
              Service
            </span>
          </nav>
        </div>
      </Layout>
    </div>
  </div>
</div>
  );
}
