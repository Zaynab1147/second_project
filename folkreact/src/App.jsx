
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Landing from './pages/landingpages'
import Contact from './pages/contact'
import Services from './pages/services'
import Web from './component/web'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/Web" element={<Web/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App


