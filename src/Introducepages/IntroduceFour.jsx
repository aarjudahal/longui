import React from "react"
import truck from "../assets/images/truck.jpeg"
import { Warehouse, Building2, Truck } from "lucide-react"


const IntroduceFour = () => {

// arrays of data for the bars
  const bars = [
  {
    icon: Warehouse,
    number: "200,000+",
    label: "Square meters warehouse space",
    top: "top-40",
    left: "left-24"
  },
  {
    icon: Building2,
    number: "14",
    label: "Warehouse centers in Vietnam",
    top: "top-54",
    left: "left-24"
  },
  {
    icon: Truck,
    number: "250",
    label: "Pickup and prime movers",
    top: "top-68",
    left: "left-24"
  }
]


  return (
    <div className="relative w-full pt-20 overflow-hidden pb-15">

      <div className=" max-w-4xl mx-auto px-6 flex flex-col lg:flex-row items-center relative">

        {/* orange card */}
        <div className="bg-[#E38B52] 
                        text-white 
                        rounded-3xl 
                        p-5 
                        w-full 
                        max-w-md 
                        relative 
                        z-30">

          <h2 className="text-2xl font-semibold mb-6">
            The Mona's Value
          </h2>

          <div className="mb-2">
            <h3 className="font-semibold mb-1">Vision</h3>
            <p className="text-sm leading-relaxed">
              We strive over decades to become one of the leading exporters
              of the Himalayan herbs.
            </p>
          </div>

          <div className="mb-2">
            <h3 className="font-semibold mb-1">Mission</h3>
            <p className="text-sm leading-relaxed">
              Deliver original and sustainable services to the community,
              maintain quality and customer satisfaction.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-1">The core values</h3>
            <ul className="text-sm space-y-1">
              <li>Attention to detail</li>
              <li>Ethical integrity</li>
              <li>Safety and diligence</li>
              <li>Responsibility to the community</li>
            </ul>
          </div>
        </div>

        {/* right image */}
        <div className="relative w-full flex justify-center lg:-ml-32 mt-16 lg:mt-0">

          <img
            src={truck}
            alt="Truck"
            className="w-full max-w-2xl relative z-0"
          />

          {/* ✅ Loop rendering */}
          {bars.map((bar, index) => {
           const Icon = bar.icon

        return (
         <div
          key={index}
            className={`absolute 
                  ${bar.top} 
                  ${bar.left} 
                  bg-blue-700 
                  text-white 
                  px-10 py-0 
                  rounded-full 
                  shadow-lg 
                  z-20 
                  flex items-center gap-2`}>
      {/* Icon */}
      <Icon size={28} />

      {/* Text Section */}
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-semibold">
          {bar.number}
        </span>
        <span className="text-xs">
          {bar.label}
        </span>
      </div>
    </div>
     )
   })}
 </div>

     </div>
    </div>
  )
}

export default IntroduceFour
