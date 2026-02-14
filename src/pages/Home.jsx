import React from "react";
import truck from "../assets/images/Rectangle 73.png";
import welcome from "../assets/images/Welcome to The MONA.png";
import words from "../assets/images/The MONA is a big BU of Indo-Trans Logistics Corporation and ITL Logistics to tap into Vietnam’s fast growing market and increasing needs for integrated logistics solutions..png";
import banner from "../assets/images/Rectangle 101.png";
import banner2 from "../assets/images/Banner_ 2 - Edited.png";
import skyblue from "../assets/images/Sky 1.png";
import pandaui from "../assets/images/Group.png";
import banner1 from "../assets/images/Banner intro 1.png";
import truck1 from "../assets/images/box-truck-isolated-background - Edited.png";
import paragraph from "../assets/images/The MONA is a big BU of Indo-Trans Logistics Corporation and ITL Logistics to tap into Vietnam’s fast growing market.png";
import mouse from "../assets/images/Group 1.png";
import Button from "../components/Button";
import line from "../assets/images/Line 22 (Stroke).png";
import { PiPaperPlaneTiltLight } from "react-icons/pi";
import { TbPlaneInflight } from "react-icons/tb";
import Card from "../components/Card";
import image1 from "../assets/images/Rectangle 87 - Edited.png"
import image2 from "../assets/images/Rectangle  88- Edited.png"
import image3 from "../assets/images/Rectangle 89 - Edited.png"
import image4 from "../assets/images/Rectangle 90 - Edited.png"
import image5 from "../assets/images/Rectangle 91- Edited.png"
import image6 from  "../assets/images/Rectangle 92 - Edited.png"

const Home = () => {
  return (
    <main className="pt-[100px] overflow-x-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full">
        <img
          src={truck}
          alt="truck"
          className="w-full h-[60vh] md:h-[70vh] lg:h-[80vh] object-cover"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-4 px-4">
          <img src={welcome} alt="welcome" className="w-[250px] md:w-[450px]" />
          <img src={words} alt="words" className="w-[250px] md:w-[400px]" />
          <img src={mouse} alt="mouse" className="w-[40px] md:w-[60px]" />
        </div>
      </section>

      {/* ================= BOOKING SECTION ================= */}
      <section className="relative bg-green-600 ">
        <img src={skyblue} className="" />
        <div className="w-full absolute -top-5 sm:-top-6 md:-top-9 lg:-top-12">
          {/* Background Banner */}
          <img src={banner} alt="banner" className="" />
        </div>
        <div className="absolute -top-20 inset-x-0">
          {/* white input form */}
          <div className="max-w-6xl mx-auto   px-6 ">
            <div className="relative bg-white rounded-lg shadow-xl p-6 md:p-10">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-xl md:text-2xl font-semibold text-orange-500">
                  Booking & Tracking
                </h1>

                <div className="flex gap-4 text-sm md:text-base">
                  <span className="flex items-center gap-1 text-orange-500 font-semibold">
                    <PiPaperPlaneTiltLight />
                    Send shipment
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <TbPlaneInflight />
                    Track item
                  </span>
                </div>
              </div>

              <hr className="my-6 text-gray-300" />

              <form className="grid md:grid-cols-5 gap-4 ">
                <div className="flex flex-col gap-2">
                  <span className="font-bold">Name</span>
                  <input placeholder="Name" className="border rounded p-2" />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold">Email</span>
                  <input
                    placeholder="Email"
                    type="email"
                    className="border rounded p-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold">Mobile</span>
                  <input
                    placeholder="Mobile"
                    type="number"
                    className="border rounded p-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold">Description</span>
                  <input
                    placeholder="Description"
                    className="border rounded p-2"
                  />
                </div>

                <div className="pt-8">
                  <Button
                    value="SUBMIT"
                    icon={PiPaperPlaneTiltLight}
                    className="h-[42px] py-5 rounded-b-full rounded-t-full"
                  />
                </div>
              </form>
            </div>
            <div className=" rounded-lg relative top-12">
              <img src={banner2} />
            </div>
            <div className="relative top-20 sm:top-20 md:top-25 lg:top-30  max-w-4xl mx-auto text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <img src={pandaui} alt="icon" className="w-10 h-10" />
                <h2 className="text-2xl md:text-4xl font-bold text-orange-500">
                  Introduction The MONA
                </h2>
              </div>

              <p className="text-gray-600 mb-4">
                ITL Logistics is a big BU of Indo-Trans Logistics Corporation
                and ITL Logistics to tap into Vietnam's fast growing market and
                increasing needs for integrated logistics solutions.
              </p>

              <p className="text-gray-600 mb-4">
                ITL Logistics combines the expertise and experience that both
                have built up over many years in South East Asia to offer
                integrated logistics solutions.
              </p>

              <p className="text-gray-600 mb-6">
                ITL Logistics is one of the market leaders in Integrated
                Logistics Service.
              </p>

              <Button
                value="SUBMIT"
                icon={PiPaperPlaneTiltLight}
                className=""
              />
            </div>
          </div>
          {/* orange banner,line and truck */}
          <section className="relative top-25 ">
            <img src={banner1} />
            <div className="absolute bottom-0">
              <img src={banner} />
            </div>
            <div className="absolute bottom-1 md:bottom-3">
              <img src={line} />
            </div>

            <div className="absolute -bottom-12 -right-16 sm:w-[310px] md:w-[350px] lg:w-[400px] xl:w-[430px] z-10">
              <img
                src={truck1}
                alt="truck"
                className="hidden sm:block object-contain"
              />
            </div>
            
          </section>
            <section className="relative top-35 px-4 bg-white text-center">
        <img src={pandaui} alt="icon" className="w-10 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-orange-500 mb-4">
          Service The MONA
        </h1>
        <div className="max-w-2xl mx-auto">
          <img src={paragraph} alt="paragraph" className="mx-auto" />
        </div>
        {/* cards image six */}
        <div className="mt-12 grid md:grid-cols-3 items-center gap-6 px-6 lg:px-10">
 <Card images={image1} title="Inland TransPortation"/>
 <Card images={image2} title="Domestic Rail"/> 
    <Card images={image3} title="Cold Chain"/>
  <Card images={image4} title="WareHouse Management"/>
   <Card images={image5} title="Cross Border Transportation"/> 
   <Card images={image6} title="Domestic Sea"/>
   
</div>
      </section>
        </div>
      </section>


    </main>
  );
};

export default Home;
