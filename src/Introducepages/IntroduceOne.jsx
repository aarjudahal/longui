import React, { useState } from 'react'
import block from '../assets/images/Rectangle 97.png'
import IntroduceTwo from './IntroduceTwo'
import IntroduceThree from './IntroduceThree'
import IntroduceFour from './IntroduceFour'
import IntroduceFive from './IntroduceFive'

const IntroduceOne = () => {
  const [activeTab, setActiveTab] = useState("corporate")

  return (
    <div>
      <div className="relative">
        <img src={block} alt="Block" className="w-full h-16 mt-4" />

        {/* Tabs */}
        <div className="absolute inset-x-0 top-4 flex items-center justify-center gap-10 text-lg font-normal">
    
          <button
            onClick={() => setActiveTab("corporate")}
            className={`px-0 md:px-4 py-5 rounded transition 
              ${activeTab === "corporate"
                ? "bg-white text-amber-600"
                : "text-white"
              }`}
          >
            Corporate Info
          </button>

          <button
            onClick={() => setActiveTab("partner1")}
            className={`px-4 py-5 rounded transition 
              ${activeTab === "partner1"
                ? "bg-white text-amber-600"
                : "text-white"
              }`}
          >
            PARTNER
          </button>

          <button
            onClick={() => setActiveTab("partner2")}
            className={`px-4 py-5 rounded transition 
              ${activeTab === "partner2"
                ? "bg-white text-amber-600"
                : "text-white"
              }`}
          >
            PARTNER
          </button>

        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-8 p-6">
        {activeTab === "corporate" && (
       <>
          <IntroduceTwo />
          <IntroduceThree />
          <IntroduceFour />
          <IntroduceFive />
       </>
  )}

        {activeTab === "partner1" && <p>First Partner Content</p>}
        {activeTab === "partner2" && <p>Second Partner Content</p>}
      </div>
    </div>
  )
}

export default IntroduceOne
