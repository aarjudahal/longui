import React from 'react'
import Rectangle213 from "../assets/images/Rectangle 213.png"
import Rectangle234 from "../assets/images/Rectangle 234.png"
import Background from "../assets/images/Background.png"
import worldMap from "../assets/images/worldMap.png"
import Vector23 from "../assets/images/Vector 23.png"
import image14 from "../assets/images/image 14.png"

const Contact = () => (
<>
<div className="pt-[100px]">

<div className="relative">
    <img src={Rectangle213} className="w-full"/>
  
</div>
  <div className="relative -top-30 inset-x-0 max-w-7xl bg-red-500 flex mx-auto">

<p>Home</p>
<p>Home</p>
    </div>

  <div className="relative -top-6">
        <img src={Rectangle234} className="h-[90vh]"/>
         <div className="absolute top-0 ">
    <img src={worldMap}/>
    </div>
        <div className="absolute -bottom-55">
<img src={Background}/>
        </div> 
  </div>

 <div className="mt-60">
  <img src={image14}/>
</div>


  
</div>
<div className="grid grid-cols-5 grid-rows-[2fr_1fr_1fr] gap-4">

  <div className="bg-red-500 col-span-2 h-40">Box 1+2</div>


  <div className="bg-blue-500 h-40">Box 3</div>

 
  <div className="bg-green-500 h-40">Box 4</div>

</div>

</>
)

export default Contact
