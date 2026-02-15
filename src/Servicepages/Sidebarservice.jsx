import React, { useState } from "react";
import { ChevronRight, Download, MapPin, Mail, Phone } from "lucide-react";
import panda from "../assets/images/Group-1.png";
import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function SidebarService({ activeIndex: propActiveIndex, onSelect }) {
  return (
    <div className="space-y-6">
      {/* Our Services Section */}
      <ServicesSection activeIndex={propActiveIndex} onSelect={onSelect} />

      {/* Our Brochure Section */}
      <BrochureSection />

      {/* Contact Info Section */}
      <ContactSection />

      {/* MONA Section */}
      <MonaSection />
    </div>
  );
}

const ServicesSection = ({ activeIndex: propActiveIndex, onSelect }) => {
  const [localActive, setLocalActive] = useState(0);

  const services = [
    { name: "Air Transport", path: "/air-transport" },
    { name: "Ocean Freight", path: "/ocean-freight" },
    { name: "Railway Transport", path: "/railway-transport" },
    { name: "Road Transport", path: "/road-transport" },
  ];

  // Use propActiveIndex if provided; fallback to local state
  const activeIndex = typeof propActiveIndex === "number" ? propActiveIndex : localActive;

  const handleSelect = (idx) => {
    if (onSelect) onSelect(idx); // triggers scroll in parent
    else setLocalActive(idx);
  };

  return (
    <div className="bg-gray-200 shadow-md p-6 lg:h-[320px] lg:w-[330px]">
      <h3 className="text-lg font-bold mb-4 text-gray-700 inline-block border-b-2 border-orange-400">
        Our Services
      </h3>

      <div className="py-2">
        {services.map((service, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={index}
              onClick={() => handleSelect(index)}
              className={`relative cursor-pointer px-6 py-3 flex items-center justify-between transition-all duration-200 group
                ${isActive ? "text-white font-medium" : "text-gray-600 hover:text-orange-500"}`}
            >
              {/* Active Background Shape */}
              {isActive && (
                <div
                  className="absolute inset-0 bg-orange-400 w-full"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 88% 100%, 0% 100%)",
                  }}
                />
              )}

              {/* Text */}
              <span className="relative z-10 text-sm">{service.name}</span>

              {/* Arrow Icon */}
              <ChevronRight
                size={18}
                className={`relative z-10 transition-colors ${
                  isActive ? "text-white" : "text-gray-400 group-hover:text-orange-500"
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const BrochureSection = () => {
  return (
    <div className="bg-orange-400 p-6 cursor-pointer hover:bg-orange-500 transition-colors shadow-md relative overflow-hidden group lg:h-[120px] lg:w-[330px]">
      <div className="relative z-10 flex items-start gap-4">
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg mb-1">Our Brochures</h3>
          <p className="text-white text-xs opacity-90">
            TheLorenaRoyal.PDF | 2.8 MB
          </p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm">
          <Download size={28} className="text-orange-400" />
        </div>
      </div>
    </div>
  );
};

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value: "1072-73-74, DAFPL Rd 55 Ber TP Road, Faridabad",
    },
    {
      icon: Mail,
      label: "Email",
      value: "Contact@thelogistics.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "0092 924 144",
    },
  ];

  return (
    <div className="bg-gray-200 shadow-md p-6 lg:h-[320px] lg:w-[330px]">
      <h3 className="text-lg font-bold mb-4 text-gray-700 inline-block border-b-2 border-orange-400">
        Contact Info
      </h3>

      <div className="space-y-5">
        {contactInfo.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
              <item.icon size={18} className="text-orange-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-sm text-gray-700 break-words leading-relaxed">
                {item.value}
              </h1>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MonaSection = () => {
  return (
    <div
      className="bg-gray-50 shadow-md p-8 text-center relative overflow-hidden lg:h-[420px] lg:w-[330px]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cg fill='%23d1d5db' opacity='0.1'%3E%3Cpath d='M200,250 C220,230 250,225 280,240 L310,260 C330,280 340,310 340,340 L335,380 C325,410 305,430 280,440 L250,440 C220,430 200,410 190,380 L185,340 C185,305 190,275 200,250 Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
  {/* Panda Logo + Text in same row */}
<div className="mb-4 mt-15 flex items-center justify-center gap-3">
  <img
    src={panda}
    alt="MONA Logo"
    className="w-10 h-10 object-contain"
  />
  <h3 className="text-base font-normal text-gray-600">
    The <span className="text-gray-900 font-bold text-xl">MONA</span>
  </h3>
</div>


      {/* Description */}
      <h2 className="text-xl font-bold mb-8 text-gray-700 leading-snug">
        Logistics & Cargo for
        <br />
        Business
      </h2>

      {/* Contact Button */}
      <div className="flex justify-center">
        <Link to="/contact">
          <Button
            label="Contact Us"
            fullWidth={false}
            className="!bg-orange-400 hover:!bg-orange-500 text-white py-3 px-8 rounded-full font-semibold text-sm shadow-sm transition-colors duration-200"
          />
        </Link>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-3 left-0 right-0 h-1 bg-orange-400"></div>
    </div>
  );
};
