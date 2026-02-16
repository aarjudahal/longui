import React from "react";



const MenuCard = ({ number, vector8, vector1, vector0, vector3,vector4,tier1}) => {
  return (
    <>
      <div className="relative rounded-lg ">
        {/* Number */}
        <div className="flex justify-center mb-4">
          <img src={number} alt="" />
        </div>

        {/* Red Box */}

        <div className="relative top-4 mx-12 ">
          <div className="absolute top-0 left-0 z-10">
            <div className="z-40 relative -top-2">
               <img src={vector4} alt="" className="w-full " />
               <div className=" absolute top-0 p-4 ">
            <img src={vector3}/>
            <div className="absolute top-0 right-0.5 p-6">
              <img src={vector4}/>
              <div className="absolute top-12 text-black mx-2 bg-blue-400">
                <p>100% workforce and assets utilization</p>
              </div>
            </div>
          </div>
            </div>
            <div className="absolute -top-10  w-full flex justify-center ">
              <div className="relative z-50">
                <img src={vector8} />
                  <div className="absolute top-4 w-full flex justify-center">
                <img src={tier1}/>
              </div>
              </div>
               
              <div className="absolute -right-0.5 top-0 z-10">
                <img src={vector1} className="w-full" />
              </div>
              <div className="absolute left-0 top-0 z-10">
                <img src={vector0} className="w-full" />
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </>
  );
};

export default MenuCard;
