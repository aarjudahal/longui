import panda from '../assets/images/Group-1.png'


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

export default {
  headerData,
  navbarData,
  footerData,
}
