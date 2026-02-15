import React from 'react'
import hero from '../assets/images/introduction.jpg'
import IntroduceOne from '../Introducepages/IntroduceOne'



const Introduce = () => (
  <div className="mt-25 ">
    <div className='relative'>
      <img src={hero} alt="Introduction" className="w-full h-96 object-cover" />
      <h1 className="absolute bottom-4 left-6 text-3xl font-normal text-black">
      Introduce
     </h1>
    
    </div>
    <IntroduceOne/>
    
    
  </div>
)

export default Introduce
