import React, { useState, useRef } from "react";
import background from "../assets/images/background.jpeg";
import Layout from "../layout/Layout";
import ColoredCard from "../components/ColoredCard";
import plane from "../assets/images/hero3.jpeg";
import { Globe, MapPin, ShieldCheck, Grid3X3 ,ArrowRight } from "lucide-react";
import HeroServices from "../Servicepages/Heroservice";
import SidebarService from "../Servicepages/Sidebarservice";
import mainimage from '../assets/images/servicemain.jpeg'
import { Link } from "react-router-dom";

const Service = () => {
  const services = [
    { icon: Globe, title: "Worldwide", bg: "#E67E22" },
    { icon: MapPin, title: "Tracking", bg: "#2980B9" },
    { icon: ShieldCheck, title: "Fast and reliable", bg: "#D35400" },
    { icon: Grid3X3, title: "Storage", bg: "#27AE60" },
  ];

  // Keep track of active section
  const [activeIndex, setActiveIndex] = useState(null);

  // Refs to each service section
  const sectionRefs = useRef([]);

  // Scroll to section manually when sidebar option clicked
  const scrollToSection = (index) => {
    setActiveIndex(index); 
    const el = sectionRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <img
          src={mainimage}
          alt="Airplane"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" />
        <div className="absolute inset-0 flex items-center">
          <Layout>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Service
              </h1>
              <nav className="text-sm md:text-base font-medium text-white/90 mt-4 md:mt-0 flex items-center">
                <Link to="/" className="hover:text-orange-500 cursor-pointer">
                  Home
                </Link>
                <span className="mx-2 text-white">
                  <ArrowRight size={16} />
                </span>
                <span className="text-orange-500 font-bold uppercase tracking-wider">
                  Service
                </span>
              </nav>
            </div>
          </Layout>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="relative w-full py-20">
        <div className="absolute inset-0 z-0">
          <img
            src={background}
            alt="Mountain Background"
            className="w-full h-full object-cover"
          />
        </div>

        <Layout>
          <div className="relative z-10 px-4">
            <div className="mb-10">
              <p className="uppercase text-gray-600 font-bold tracking-[0.2em] text-lg mb-2">
                Our Services
              </p>
              <h2 className="uppercase text-3xl font-semibold text-gray-600">
                What we can do for you
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {services.map((item, index) => (
                <ColoredCard
                  key={index}
                  icon={item.icon}
                  title=""
                  value={item.title}
                  bg={item.bg}
                />
              ))}
            </div>
          </div>
        </Layout>
      </div>

      {/* 3. Plane Image */}
      <div className="w-full h-[300px] md:h-[450px]">
        <img
          src={plane}
          alt="Plane"
          className="w-full h-full object-cover shadow-inner"
        />
      </div>

      {/* 4. Two Column Layout: Sidebar + Hero Services */}
      <div className="bg-white py-8">
        <Layout>
          <div className="grid lg:grid-cols-[300px_1fr] gap-12">
            {/* Sidebar */}
            <aside>
              <SidebarService
                activeIndex={activeIndex}
                onSelect={scrollToSection} // click triggers scroll
              />
            </aside>

            {/* Main content */}
            <main>
              <HeroServices refs={sectionRefs} />
            </main>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default Service;
