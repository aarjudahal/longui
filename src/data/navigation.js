import panda from '../assets/images/Group-1.png'
import image1 from '../assets/images/image1.jpeg';
import image2 from '../assets/images/image2.jpeg';
import image3 from '../assets/images/image3.jpeg';

export const headerData = {
  smallText: 'Member of The MONA Corp',
  hours: 'MON - FRI: 08:00 AM - 17:30 PM',
  hotline: '0901 814 144',
  supportEmail: 'info@itlogistics.vn',
  supportLink: '#',
}

export const navbarData = {
  logo: panda,
  brandText: 'MONA.Media',
  brandSubtitle: 'Premium Web Design & Digital Marketing Solutions',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Introduce', href: '/Introduce' },
    { label: 'Service', href: '/Service' },
    { label: 'News', href: '/News' },
    { label: 'Contact', href: '/Contact' },
  ],
  cta: { label: 'Liên hệ chúng tôi', href: '/Contact' },
}

export const footerData = {
  contactUs: {
    title: 'CONTACT US',
    address: '1573/23 B, CMT8, P7, Quận Tân Bình TP HCM',
    email: 'contact@itlogistics.com',
    phone: '0901 814 144',
  },
  aboutUs: {
    title: 'ABOUT US',
    links: [
      { label: 'Corporate Info', href: '#' },
      { label: 'Our Value', href: '#' },
      { label: 'Our People', href: '#' },
      { label: 'Our Customer', href: '#' },
    ],
  },
  news: {
    title: 'NEWS',
    links: [
      { label: 'Cooperation News', href: '#' },
      { label: 'Brochure Downloads', href: '#' },
      { label: 'Industry News', href: '#' },
    ],
  },
  service: {
    title: 'SERVICE',
    links: [
      { label: 'Island Transportation', href: '#' },
      { label: 'Domestic Logistics', href: '#' },
      { label: 'Cold Chain', href: '#' },
      { label: 'Warehouse Management', href: '#' },
      { label: 'Cross Border Transportation', href: '#' },
      { label: 'Domestic Sea', href: '#' },
    ],
  },
  socialMedia: {
    title: 'SOCIAL MEDIA',
    links: [
      { icon: 'youtube', href: '#' },
      { icon: 'linkedin', href: '#' },
      { icon: 'facebook', href: '#' },
      { icon: 'tiktok', href: '#' },
    ],
  },
  copyright: '© All rights reserved',
  brandName: 'MONA.Media / Website',
}

// News articles data
export const newsArticles = [
  {
    id: 1,
    title: "Cargo handbook, when alone to explore the world without worrying about lost",
    category: "Air Cargo, Trucking",
    date: "August, 30, 2023",
    image: "/images/plane-runway.png",
    featured: true
  },
  {
    id: 2,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 3,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
  {
    id: 4,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 5,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
  {
    id: 6,
    title: "Cargo handbook, when alone to explore the world without worrying about lost",
    category: "Air Cargo, Trucking",
    date: "August, 30, 2023",
    image: "/images/plane-runway.png"
  },
  {
    id: 7,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 8,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
  {
    id: 9,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 10,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
  {
    id: 11,
    title: "Cargo handbook, when alone to explore the world without worrying about lost",
    category: "Air Cargo, Trucking",
    date: "August, 30, 2023",
    image: "/images/plane-runway.png"
  },
  {
    id: 12,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 13,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
  {
    id: 14,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/green-truck.png"
  },
  {
    id: 15,
    title: "TM celebrates 40 years, the way we travel",
    category: "Air Cargo, Trucking",
    date: "August 30, 2023",
    image: "/images/air-transat-2.png"
  },
]

// Recent posts data
export const recentPosts = [
  {
    title: "TM celebrates 40 years...",
    date: "October 9, 2015",
    image: image1
  },
  {
    title: "TM to exhibit at Logistics...",
    date: "September 17, 2015",
    image: image2
  },
  {
    title: "Prepare for black friday...",
    date: "September 16, 2015",
    image: image3
  },
]

// Categories data
export const categories = [
  { name: "Courier", count: 12, active: true },
  { name: "Road", count: 8, active: false },
  { name: "Transport", count: 15, active: false },
  { name: "Cargo", count: 6, active: false },
]
export default {
  headerData,
  navbarData,
  footerData,
}
