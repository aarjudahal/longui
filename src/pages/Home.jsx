import React from "react";
import truck from "../assets/images/Rectangle 73.png";
import words from "../assets/images/The MONA is a big BU of Indo-Trans Logistics Corporation and ITL Logistics to tap into Vietnam’s fast growing market and increasing needs for integrated logistics solutions..png";
import welcome from "../assets/images/Welcome to The MONA.png";
import banner from "../assets/images/Rectangle 101.png";
import skyblue from "../assets/images/Sky 1.png";
import banner2 from "../assets/images/Banner_ 2 - Edited.png";
import pandaui from "../assets/images/Group.png";
import banner1 from "../assets/images/Banner intro 1.png";
import Button from "../components/Button";
import lineStripes from "../assets/images/Line 22 (Stroke).png";
import service from "../assets/images/Service The MONA.png";
import paragraph from "../assets/images/The MONA is a big BU of Indo-Trans Logistics Corporation and ITL Logistics to tap into Vietnam’s fast growing market.png";
import Card from "../components/Card";
import demo from "../assets/images/Rectangle 86.png";
import value from "../assets/images/Group 4.png";
import ColoredCards from "../components/ColoredCard";
import two from "../assets/images/02.png";
import MenuCard from "../components/MenuCard";
import mouse from "../assets/images/Group 1.png";
import { PiPaperPlaneTiltLight } from "react-icons/pi";
import { TbPlaneInflight } from "react-icons/tb";
import { IoIosArrowRoundForward } from "react-icons/io";
import truck1 from "../assets/images/truck1.png";
import container from "../assets/images/Rectangle 88.png";
import ship from "../assets/images/Rectangle 91.png";

const Home = () => (
  <>
    <main className="pt-[100px] ">
      <section className="relative w-full bg-red-900">
        <img
          src={truck}
          alt="truck"
          className="w-[700px] sm:w-[760px] md:w-full h-[45vh] sm:h-[50vh] md:h-[70vh] lg:h-[80vh] object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center top-8 sm:top-8 md:top-12  text-center gap-4 md:gap-7">
          <img
            src={welcome}
            alt="welcome"
            className="w-[300px] sm:w-[320px] md:w-[500px] lg:w-[600px]"
          />
          <img
            src={words}
            alt="words"
            className="w-[280px] sm:w-[300px] md:w-[450px]"
          />
          <img
            src={mouse}
            alt="mouse"
            className="w-[40px] sm:w-[45px] md:w-[65px] sm:mt-2 "
          />
        </div>
      </section>

      <section className="relative ">
        <img src={skyblue} alt="sky" className="w-full " />

        <div className="absolute -top-5 inset-x-0 flex justify-center">
          <img src={banner} />

          <div className="absolute -top-6 bg-white py-3 sm:py-6 md:py-8 px-3 sm:px-6  md:px-8 rounded mx-5 md:mx-8 ">
            <div className="flex justify-between rounded items-center gap-10 sm:gap-40 md:gap-0   ">
              <h1 className=" font-semibold text-orange-400 text-[16px] sm:text-[19px] md:text-2xl ">
                Booking & Tracking
              </h1>
              <div className="flex gap-2 md:gap-6 text-[10px] sm:text-sm md:text-md lg:text-[16px]">
                <span className=" text-orange-400 font-semibold flex gap-1 ">
                  <span className="mt-1">
                    <PiPaperPlaneTiltLight />
                  </span>
                  Send a shipment
                </span>
                <span className="text-gray-200">|</span>
                <span className="text-gray-400  flex gap-1">
                  <span className="mt-1">
                    <TbPlaneInflight />
                  </span>
                  Track item
                </span>
              </div>
            </div>
            <hr className="text-gray-200 mt-2 md:mt-9 " />
            <form className="pt-1 md:pt-4 grid md:grid-cols-5 gap-2 md:gap-4">
              <div className="flex flex-col md:gap-1">
                <span className="font-semibold md:font-bold">Name</span>
                <input
                  placeholder="First Name"
                  type="text"
                  className="border rounded border-gray-300 h-8 sm:h-9 md:h-10 "
                />
              </div>
              <div className="flex flex-col md:gap-1">
                <span className="font-semibold md:font-bold">Email</span>
                <input
                  placeholder="Email"
                  type="email"
                  className="border rounded border-gray-300 h-8 sm:h-9 md:h-10 text-sm md:text-base"
                />
              </div>
              <div className="flex flex-col md:gap-1">
                <span className="font-semibold md:font-bold">Mobile</span>
                <input
                  placeholder="Mobile"
                  type="number"
                  className="border rounded border-gray-300 h-8 sm:h-9 md:h-10 text-sm md:text-base"
                />
              </div>
              <div className="flex flex-col md:gap-1">
                <span className="font-semibold md:font-bold">Description</span>
                <input
                  placeholder="Note"
                  type="text"
                  className="border rounded border-gray-300 h-8 sm:h-9 md:h-10 text-sm md:text-base"
                />
              </div>
              <div className="flex flex-col pt-2 md:pt-7 ">
                <Button
                  value="SUBMIT"
                  icon={PiPaperPlaneTiltLight}
                  className="h-[40px]"
                />
              </div>
            </form>
          </div>
          <div className="absolute top-95 md:top-65  lg:max-w-5xl rounded mx-5 md:mx-8 mt-6 md:mt-2 ">
            <img src={banner2} className="" />
          
          </div>



 <div className="absolute top-170 sm:left-20 md:left-10 lg:left-30 max-w-2xl md:max-w-3xl lg:md-max-4xl lg:pt-6 bg-red-500">
    <div className="flex items-center gap-4 mb-4">
      <img src={pandaui}/>
      <h2 className="text-3xl md:text-4xl font-bold text-orange-500">
        Introduction The MONA
      </h2>
    </div>
  
    <div className="space-y-5 text-gray-600 text-sm md:text-base pl-20 pr-50">
      <p>
        ITL Logistics is a big BU of Indo-Trans Logistics Corporation and
        ITL Logistics to tap into Vietnam’s fast growing market and increasing
        needs for integrated logistics solutions.
      </p>

      <p>
        ITL Logistics combines the expertise and experience that both have
        built up over many years in South East Asia to offer integrated
        logistics solutions and strategic value to our clients.
      </p>

      <p>
        ITL Logistics is one of the market leaders in Integrated Logistics
        Service, delivering high quality services to satisfy clients’ complex
        logistics needs to grow your business.
      </p>
    </div>

   
    <div className="mt-8 pl-20">
      <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-full   flex items-center gap-2">
        See detail
        <span>→</span>
      </button>
    </div>

 

              {/* <img src={pandaui} />
              <h1>Introduction The MONA</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                nulla quia. Excepturi cum, velit, quidem ab eos sapiente iure
                adipisci ex maxime dolorem sed. Dolores laudantium temporibus
                ipsa earum dolorum?
              </p>
                <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                nulla quia. Excepturi cum, velit, quidem ab eos sapiente iure
                adipisci ex maxime dolorem sed. Dolores laudantium temporibus
                ipsa earum dolorum?
              </p>
               <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                nulla quia. Excepturi cum, velit, quidem ab eos sapiente iure
                adipisci ex maxime dolorem sed. Dolores laudantium temporibus
                ipsa earum dolorum?
              </p> */}
              
            </div>

          {/* <div className="absolute top-126 md:top-55 flex items-center justify-center pt-12 w-full ">
               
            <div className="relative">
              <img src={banner2} className=" pl-15  md:max-w-4xl lg:max-w-6xl" />
              <div className="relative top-5  flex flex-col">
              <div className="bg-red-600">
                <div className="flex gap-2 items-center pl-10 bg-blue-500">
                  <span>
                    <img src={pandaui} className="w-[40px]" />
                  </span>
                  <h1 className="font-bold text-2xl text-amber-500">
                    Introduction The MONA
                  </h1>
                </div>
                <div className=" flex gap-2 flex-col bg-green-400 pl-6 pr-5 items-center">
                  <p className="">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Vitae quibusdam doloribus nobis eum corporis sapiente ex
                    amet accusamus dolorum? Esse dolor 
                  </p>
                  <p className="">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Vitae quibusdam doloribus nobis eum corporis sapiente ex
                  
                  </p>
                  <p className="">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Vitae quibusdam doloribus nobis eum corporis sapiente ex
                    amet accusamus 
                  </p>
                </div>
                <div className="w-[100px] pl-3">
                  <Button icon={IoIosArrowRoundForward} value="See detail" size className="rounded-full " />
                </div>
              </div>
              <div className="w-[800px]">
                <div className="absolute">
                  <img src={banner1} className="object-cover " />
                  <div className="relative -top-10">
                    <img src={banner} />
                    <div className="absolute top-5">
                      <img src={lineStripes} className="" />
                    </div>
                    <div className=" absolute h-[300px] w-[400px] -top-50 -right-20 ">
                      <img src={truck1} className="h-[400px] w-[600px]" />
                    </div>
                    <div className="flex flex-col items-center pt-14 gap-3">
                      <img src={pandaui} className="w-[60px]" />
                      <img src={service} className="" />
                      <img src={paragraph} />
                    </div>
                    <div className="max-w-8xl mx-auto">
                      <div className="grid grid-cols-3 gap-4 pt-12 ">
                        <Card title="shipping" images={container} />
                        <Card title="shipping" images={ship} />
                        <Card title="shipping" images={container} />
                        <Card title="shipping" images={ship} />
                        <Card title="shipping" images={ship} />
                        <Card title="shipping" images={container} />
                      </div>
                    </div>
                    <div className="pt-10 flex flex-col items-center ">
                      <div>
                        <img src={value} />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-rows-4">
                    <img src={two}/>
                    <MenuCard/>
                     <MenuCard/>
                      <MenuCard/>
                  </div>
             
                  <div className="flex items-center gap-2 max-w-6xl bg-amber-800 mx-auto pt-7 ">
                    <img src={pandaui} />
                    <p className="font-bold text-orange-400 text-3xl">
                      Feature News
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div> */}
        </div>
      </section>
    </main>
  </>
);

export default Home;
