import React from 'react'
import background from '../assets/images/background.jpeg'
import industry from '../assets/images/introduce3.jpeg'
import Import from '../assets/images/import-removebg-preview.png'
import Export from '../assets/images/export-removebg-preview.png'
import ColoredCard from '../components/ColoredCard'
import { Truck, Ship, Plane } from "lucide-react";

const IntroduceThree = () => {
  return (
    <div className="relative flex w-screen min-h-[1000px] lg:min-h-[1000px] md:min-h-[900px] overflow-visible">

      {/* Background */}
      <img
        src={background}
        alt="Background"
        className="w-full h-[400px] md:h-auto lg:h-auto"
      />

      {/* Industry Section */}
      <div className="absolute left-1/2 -top-10 lg:-top-20 md:-top-30 -translate-x-1/2 z-10 w-full flex flex-col items-center">

        {/* Industry Image Wrapper */}
        <div className="relative w-[58%] md:w-[550px] lg:w-[800px] ">
          <img
            src={industry}
            alt="Industry"
            className="w-full h-full rounded-3xl shadow-lg"
          />
        </div>

        {/* Overlapping Icons Wrapper */}
        <div className="relative w-[75%] md:w-[600px] lg:w-[800px] ">

          <img
            src={Import}
            alt="Import"
            className="absolute -bottom-25 md:-bottom-44 lg:-bottom-74 left-20 md:left-28 lg:left-28 w-20 md:w-40 lg:w-64 h-25 md:h-44 lg:h-74 z-20"
          />

          <img
            src={Export}
            alt="Export"
            className="absolute -bottom-28 md:-bottom-53 lg:-bottom-84 right-25 md:right-60 lg:right-70 w-20 md:w-38 lg:w-64 h-28 md:h-53 lg:h-84 z-20"
          />

          {/* Text Section - FIXED POSITIONING HERE */}
          <div className="absolute top-0 left-0 md:left-auto md:right-[-350px] lg:right-[-650px] text-gray-500 lg:text-gray-400 w-full mt-18 md:mt-10 lg:mt-20 px-6">
            <div className='w-full md:w-[300px] lg:w-[400px]'>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold  mt-13 md:mb-1 lg:mb-4 text-gray-500 md:text-gray-400">
                Goods are shipped from Abroad
              </h2>
              <p className="text-xs md:text-sm leading-relaxed ">
                With over 20 years of experience in the logistics industry, we have developed a deep understanding of the complexities and challenges that our clients face.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Colored Card Overlapping */}
      
<div className="absolute bottom-[-180px] md:bottom-[10px] lg:bottom-[-20px] z-30 w-full flex justify-center gap-4">
  
  <ColoredCard
    icon={Truck}
    title="Goods by Road"
    value="1200+"
    bg="#d46a1f"
  />

  <ColoredCard
    icon={Ship}
    title="Goods by Sea"
    value="900+"
    bg="#2b6cb0"
  />

  <ColoredCard
    icon={Plane}
    title="Air Cargo"
    value="500+"
    bg="#2f855a"
  />

</div>

    </div>
  )
}

export default IntroduceThree