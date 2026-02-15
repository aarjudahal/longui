import React from 'react'
import corporateImage from '../assets/images/delivery.jpg'

const IntroduceTwo = () => {
  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 py-6 md:py-10 mb-15 md:mb-50">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="w-full lg:flex-1 order-2 lg:order-1">
          <h2 className="text-lg sm:text-3xl md:text-4xl font-semibold text-black mb-3 md:mb-4">
            About The Mona Corporation
          </h2>
          <p className="text-sm sm:text-sm text-black leading-relaxed mb-3 md:mb-4">
            The Mona is positioned to be the premier regional solutions provider for Integrated Logistics Solution Services, Manufacturing, Freight Management and Distribution. The Mona is dedicated to providing highest quality logistics and related services throughout our supply chain. we strive for complete customer satisfaction at all times. The Mona is committed to delivering the highest quality standards that exceed customer expectations.
          </p>
          <p className="text-sm sm:text-sm text-black leading-relaxed mb-3 md:mb-4">
            In addition, The Mona is transforming to cater for the future including developing expertise in E-commerce and shared economies.
          </p>
          <p className="text-sm sm:text-sm text-black leading-relaxed">
            The Mona endeavors to stay ahead through creating creative solutions and the development of new services and products to provide customers with unparalleled service. Our success is attributed to our employees and measured by the enrichment of the quality of life of our people. We also continue to aim to build on our social and civic responsibilities to the communities we serve.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full lg:flex-1 order-1 lg:order-2">
          <img 
            src={corporateImage} 
            alt="Corporate" 
            className="w-full h-auto rounded shadow-lg"
          />
        </div>
      </div>
    </div>
  )
}

export default IntroduceTwo
