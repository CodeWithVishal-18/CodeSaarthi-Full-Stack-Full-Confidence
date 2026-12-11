import React, { memo } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

let App = memo(() => (
  <div className="d-flex flex-column min-vh-100">
    <Navbar />
    <div className="container flex-grow-1 mt-5">
      <Outlet />
    </div>
    <Footer />
  </div>
))

export default App;
