import React, { useState } from "react";
import background from "../assets/images/136648a9d654110a4845 1.png";
import firstlogo from "../assets/images/logo1.png";
import secondlogo from "../assets/images/logo2.png";
import thirdlogo from "../assets/images/logo3.png";

const AwardsData = [
  {
    id: 0,
    title: "NATIONAL BRAND - VIETNAM VALUE",
    description:
      "The National Brand Award is the only trade promotion program at the Government level, aimed at developing strong brands of Vietnamese enterprises. This is a prestigious award, recognized by the Government, business community and consumers.",
    logo: firstlogo,
    videoThumb:
      "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
  {
    id: 1,
    title: "VNR 500 - TOP 500 ENTERPRISES",
    description:
      "VNR500 is based on the Fortune 500 model, honoring the largest enterprises in Vietnam that have achieved remarkable successes in their business activities.",
    logo: secondlogo,
    videoThumb:
      "https://img.youtube.com/vi/3JZ_D3ELwOQ/maxresdefault.jpg",
  },
  {
    id: 2,
    title: "TOP 10 TYPICAL BRANDS",
    description:
      "Recognizing outstanding achievements in innovation and market leadership within the local industry for the fiscal year.",
    logo: thirdlogo,
    videoThumb:
      "https://img.youtube.com/vi/zpOULjyy-n8/maxresdefault.jpg",
  },
];

const IntroduceFive = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % AwardsData.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + AwardsData.length) % AwardsData.length
    );
  };

  const currentData = AwardsData[activeIndex];

  return (
    <section
      className="relative w-full flex flex-col items-center bg-cover bg-center py-20"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="max-w-6xl w-full px-4">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[300px]">

          {/* Left Side */}
          <div className="flex flex-col gap-8">

            <h2 className="text-3xl font-semibold text-gray-800">
              Awards and Associations
            </h2>

            <div className="flex gap-6 animate-fadeIn">
              <img
                src={currentData.logo}
                alt="Logo"
                className="w-24 h-24 object-contain"
              />

              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-4 uppercase">
                  {currentData.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {currentData.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Video */}
          <div className="relative rounded-xl overflow-hidden shadow-xl aspect-video bg-black">
            <img
              src={currentData.videoThumb}
              alt="Video"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center cursor-pointer">
              <div className="bg-red-600 p-4 rounded-full hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Logo Slider */}
        <div className="flex items-center justify-center gap-6 mt-16">
          <button
            onClick={handlePrev}
            className="text-gray-400 hover:text-orange-500 text-2xl"
          >
            ❮
          </button>

          <div className="flex gap-8 items-center">
            {AwardsData.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer p-2 transition-all duration-300 rounded-lg ${
                  activeIndex === index
                    ? "border-2 border-orange-500 scale-110"
                    : "opacity-50 grayscale hover:grayscale-0"
                }`}
              >
                <img src={item.logo} alt="brand" className="h-12 w-auto" />
              </div>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="text-gray-400 hover:text-orange-500 text-2xl"
          >
            ❯
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {AwardsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-3 rounded-full transition-all ${
                activeIndex === index
                  ? "bg-orange-500 w-8"
                  : "bg-gray-300 w-3"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroduceFive;
