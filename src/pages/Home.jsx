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
import truck1 from "../assets/images/box-truck-isolated-background - Edited.png"
import container from "../assets/images/Rectangle 88.png";
import ship from "../assets/images/Rectangle 91.png";

const Home = () => (
  <>
    <main className="relative pt-[100px] ">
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

      <section className="relative w-full ">
        <img src={skyblue} alt="sky" className="object-cover w-full" />

        <div className="absolute -top-5 inset-x-0 flex justify-center">
          <div className="absolute xl:-top-10 lg:-top-6 md:-top-3 sm:-top-2">
            <img src={banner} className="w-[1800px]"/>
          </div>

          <div className="absolute -top-6 bg-white py-3 sm:py-6 md:py-10 md:pb-15 px-3 sm:px-6  md:px-8 rounded mx-5 md:mx-8 ">
            <div className="flex justify-between rounded items-center gap-10  sm:gap-40 md:gap-0 xl:gap-152 ">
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
          <div className="absolute top-95 md:top-65  md:max-w-5xl lg:max-w-6xl xl:max-w-7xl rounded mx-5 md:mx-9 lg:mx-10 sm:mt-8 md:mt-6 lg:mt-8">
            <img src={banner2} className="" />
          </div>

          <div className="relative top-125  sm:top-162 md:top-142 xl:top-170 px-6 lg:mt-20">
            <div className="w-full max-w-4xl  py-6  rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <img src={pandaui} alt="icon" className="w-10 h-10" />
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500">
                  Introduction The MONA
                </h2>
              </div>
              <div className="space-y-5 text-gray-600 text-sm md:text-base">
                <p>
                  ITL Logistics is a big BU of Indo-Trans Logistics Corporation
                  and ITL Logistics to tap into Vietnam's fast growing market
                  and increasing needs for integrated logistics solutions.
                </p>

                <p>
                  ITL Logistics combines the expertise and experience that both
                  have built up over many years in South East Asia to offer
                  integrated logistics solutions and strategic value to our
                  clients.
                </p>

                <p>
                  ITL Logistics is one of the market leaders in Integrated
                  Logistics Service, delivering high quality services to satisfy
                  clients, complex logistics needs to grow your business.
                </p>
              </div>

              <div className="mt-8">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-full flex items-center gap-2">
                  See detail
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
          
    <section className="absolute top-190 w-full overflow-x-hidden mt-50">

  {/* Full width banner */}
  <img
    src={banner1}
    alt="banner"
    className="w-full object-cover"
  />

  {/* Truck on right side */}
  <div className="absolute bottom-0 -right-25 w-[180px] sm:w-[250px] md:w-[350px] lg:w-[500px]">
    <img
      src={truck1}
      alt="truck"
      className="w-full h-auto object-contain "
    />
  </div>
  <div className=" bg-red-500 ">
 <img src={banner} className=""/>
  </div>

</section>
  <div className="absolute top-500 flex">
<div><img src={pandaui}/></div>
<div><img src={service}/></div>
</div>

        </div>
      </section>
    </main>
  </>
);

export default Home;
