import React from "react";
import airtransport from "../assets/images/airtransport.jpeg";
import railway from "../assets/images/railway.jpeg";
import cargo from "../assets/images/cargo.jpeg";

const sections = [
  {
    title: "Air Transport",
    description: `At our transportation company, we believe in delivering unparalleled service to our customers.
      With decades of experience in the industry, we have earned a reputation for reliability and precision,
      providing timely and efficient transportation solutions to businesses and individuals across the country.
      Our commitment to excellence begins with our highly skilled team of drivers, logistics experts and support staff.`,
    image: airtransport,
    imageClass: "w-full h-[400px] object-cover rounded-lg",
  },
  {
    title: "Ocean Freight",
    description: `Our ocean freight service provides cost-effective and scalable shipping solutions for international cargo.
      We coordinate full container loads (FCL) and less-than-container loads (LCL) with trusted carriers.`,
    image: cargo,
    imageClass: "w-full h-[300px] object-cover rounded-lg",
  },
  {
    title: "Railway Transport",
    description: `Rail transport is an efficient option for long-distance land shipments. We provide scheduled departures,
      secure handling and route optimization to ensure timely delivery.`,
    image: railway,
    imageClass: "w-full h-[300px] object-cover rounded-lg",
  },
  {
    title: "Road Transport",
    description: `Our road transport network covers local and regional deliveries with end-to-end tracking and
      flexible scheduling to meet tight deadlines.`,
    image: cargo,
    imageClass: "w-full h-[300px] object-cover rounded-lg",
  },
];

const HeroServices = ({ refs }) => {
  return (
    <div className="space-y-12">
      {sections.map((section, idx) => (
        <React.Fragment key={idx}>
          {/* Service Section */}
          <div className="space-y-6">
            <div>
              <h1
                ref={(el) => (refs.current[idx] = el)} // assign refs here
                className="text-2xl font-bold mb-4 scroll-mt-24"
              >
                {section.title}
              </h1>
              <p className="text-gray-600 leading-relaxed">{section.description}</p>
            </div>
            <img
              src={section.image}
              alt={section.title}
              className={section.imageClass}
            />
          </div>

          {/* How to Benefit — only after Air Transport */}
          {idx === 0 && (
            <div>
              <h2 className="text-xl font-bold mb-2">How to benefit</h2>
              <p className="text-gray-500 mb-8">
                We're providing efficient and reliable transport solutions with a commitment to excellence.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="bg-white p-8 flex flex-col items-center text-center rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <img src={cargo} alt="Cargo" className="w-16 h-16 mb-4" />
                    <h4 className="font-bold text-sm uppercase text-gray-800">
                      Cargo inspection
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">
                      Cargo inspection and cargo tracking
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default HeroServices;
