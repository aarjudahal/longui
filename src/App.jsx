import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { headerData, navbarData, footerData } from './data/navigation'
import Button from './components/Button'
import Card from './components/Card'
import Home from './pages/Home'
import Introduce from './pages/Introduce'
import Service from './pages/Service'
import News from './pages/News'
import Contact from './pages/Contact'
import ColoredCards from './components/ColoredCard'



const App = () => {
  return (
    <BrowserRouter>
      <Header data={headerData} />
      <Navbar data={navbarData} />
      <div className="pt-28 pb-96">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Introduce" element={<Introduce />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/News" element={<News />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer data={footerData} />
    </BrowserRouter>
  )
}

export default App

