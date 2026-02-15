import React, { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { recentPosts, categories } from "../data/navigation";
import panda from "../assets/images/Group-1.png";
import Button from "../components/Button";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="space-y-6">
      {/* Search Box */}
      <SearchBox />

      {/* Recent Posts */}
      <RecentPosts posts={recentPosts} />

      {/* Categories */}
      <Categories items={categories} />

      {/* MONA Section */}
      <MonaSection />
    </div>
  );
}

const SearchBox = () => {
  return (
    <div>
      {/* Search box */}
      <div className="bg-white border-2 border-gray-300 p-1">
        <div className="relative">
          <input
            type="text"
            placeholder="Search News..."
            className="w-full pl-4 pr-10 py-2 outline-none"
          />

          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-400">
            <Search size={20} />
          </button>
        </div>
      </div>

      {/* Divider completely outside the box */}
      <div className="border-b-2 border-gray-300 mt-4"></div>
    </div>
  );
};

const RecentPosts = ({ posts }) => {
  return (
    <div className="bg-gray-100 rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-orange-400 w-1/4 inline-block">
        RecentPost
      </h3>

      <div className="space-y-4">
        {posts.map((post, index) => (
          <div key={index} className="flex gap-3 group cursor-pointer">
            <img
              src={post.image}
              alt={post.title}
              className="w-16 h-16 object-cover rounded flex-shrink-0"
            />

            <div className="flex-1">
              <h4 className="text-sm font-semibold mb-1 group-hover:text-orange-400 transition-colors line-clamp-2 leading-tight">
                {post.title}
              </h4>
              <p className="text-xs text-gray-500">{post.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Categories = ({ items = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-gray-100 rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-orange-400 w-1/4 inline-block">
        Categories
      </h3>

      <div className="space-y-3">
        {items.map((category, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative cursor-pointer px-4 py-3 text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "text-white"
                    : "text-gray-600 hover:text-orange-500"
                }`}
            >
              {/* Active Background Shape */}
              {isActive && (
                <div
                  className="absolute inset-0 bg-orange-400 w-66"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 88% 100%, 0% 100%)",
                  }}
                />
              )}

              {/* Text */}
              <span className="relative z-10">{category.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MonaSection = () => {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-10 text-center relative overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cg fill='%23d1d5db' opacity='0.18'%3E%3Cpath d='M200,250 C220,230 250,225 280,240 L310,260 C330,280 340,310 340,340 L335,380 C325,410 305,430 280,440 L250,440 C220,430 200,410 190,380 L185,340 C185,305 190,275 200,250 Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* Panda Logo */}
      <div className="mb-6">
        <div className="w-24 h-24 mx-auto  flex items-center justify-center">
          <img
            src={panda}
            alt="MONA Logo"
            className="w-12 h-12 object-contain"
          />
        </div>

        <h3 className="text-lg font-normal text-gray-600">
          The <span className="text-gray-900 font-bold text-xl">MONA</span>
        </h3>
      </div>

      {/* Description */}
      <h2 className="text-2xl font-bold mb-10 text-gray-600 leading-snug px-4">
        Logistics & Cargo for
        <br />
        Business
      </h2>

      <div className="flex justify-center">
        <Link to="/contact">
          <Button
            label="Contact Us"
            fullWidth={false}
            className="!bg-orange-400 hover:!bg-orange-500 text-white py-4 px-8 rounded-full font-bold text-lg shadow-sm"
          />
        </Link>
      </div>
    </div>
  );
};
