import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { headerData, footerData } from './data/navigation'
import Button from './components/Button'
import Card from './components/Card'
import Home from './pages/Home'
import Introduce from './pages/Introduce'
import Service from './pages/Service'
import News from './pages/News'
import Contact from './pages/Contact'



const App = () => {
  return (
    <BrowserRouter>
    <div >


      <Header data={headerData} />
      <div className="flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Introduce" element={<Introduce />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/News" element={<News />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer data={footerData} />
          </div>  
    </BrowserRouter>
  )
}

export default App

