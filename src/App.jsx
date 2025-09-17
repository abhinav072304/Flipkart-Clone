import React from 'react'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Slider from './components/Slider'
import Login from './components/Login'
import { BrowserRouter as Router, Routes, Route, BrowserRouter, Link } from 'react-router-dom'
import Cart from './components/Cart'

const App = () => {
  return (
    <>
<BrowserRouter>
      <Navbar />
      <span><Link to="/login">Login</Link></span>
      <span><Link to="/cart"></Link></span>

      <Routes>
        <Route path="/" element={<Main />} />       {/* Home or default */}
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />}/>
        {/* other routes */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
