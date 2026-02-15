import React from "react";
import {
  Mail,
  MapPin,
  Phone,
  Youtube,
  Linkedin,
  Facebook,
  Music,
} from "lucide-react";
import { footerData } from "../data/navigation";
import Layout from "../layout/Layout";

export default function Footer({ data = footerData }) {
  const {
    contactUs,
    aboutUs,
    news,
    service,
    socialMedia,
    copyright,
    brandName,
  } = data;

  const SocialIcon = ({ icon }) => {
    const iconMap = {
      youtube: <Youtube size={20} />,
      linkedin: <Linkedin size={20} />,
      facebook: <Facebook size={20} />,
      tiktok: <Music size={20} />,
    };
    return iconMap[icon] || <span>{icon}</span>;
  };

  return (
    <footer className="bottom-0 left-0 right-0 bg-orange-400 text-white max-h-96 overflow-y-auto">
      {/* Main Footer Content */}
      <Layout>
        <div className="w-full  px-4 sm:px-6 lg:px-8 py-12 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Contact Us Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 uppercase">
                {contactUs.title}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <p>{contactUs.address}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <a
                    href={`mailto:${contactUs.email}`}
                    className="hover:underline"
                  >
                    {contactUs.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <a
                    href={`tel:${contactUs.phone}`}
                    className="bg-white text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-gray-100"
                  >
                    {contactUs.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* About Us Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 uppercase">
                {aboutUs.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {aboutUs.links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* News Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 uppercase">{news.title}</h3>
              <ul className="space-y-2 text-sm">
                {news.links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 uppercase">
                {service.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {service.links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 uppercase">
                {socialMedia.title}
              </h3>
              <div className="flex gap-4">
                {socialMedia.links.map((link, i) => {
                  const bgColorMap = {
                    youtube: "bg-red-600 text-white",
                    linkedin: "bg-blue-700 text-white",
                    facebook: "bg-blue-600 text-white",
                    tiktok: "bg-black text-white",
                  };
                  return (
                    <a
                      key={i}
                      href={link.href}
                      className={`w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity ${bgColorMap[link.icon] || "bg-gray-600 text-white"}`}
                      title={link.icon}
                    >
                      <SocialIcon icon={link.icon} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Layout>

      {/* Copyright Section */}
      <div className="bg-orange-300 text-center py-4 text-sm">
        <p>
          {copyright} <span className="font-bold">{brandName}</span>
        </p>
      </div>
    </footer>
  );
}
