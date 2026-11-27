import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './Home'
import About from './About'
import Courses from './Courses'
import Services from './Services'
import Contact from './Contact'

import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

function Menu() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default Menu