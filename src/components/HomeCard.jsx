import React from 'react'
import orange from "../assets/images/Rectangle 98.png"
const HomeCard = ({title, images }) => {
  return (
     <div className="relative w-full">
         
         <img
           src={images}
           alt={title}
           className="w-full h-auto object-cover"
         />
   
         <div className="absolute bottom-0  w-full">
           <img src={orange}  className="w-full" />
           
           <span className="absolute inset-0 flex items-center justify-center text-white font-semibold">
             {title}
           </span>
         </div>
   
       </div>
  )
}

export default HomeCard;