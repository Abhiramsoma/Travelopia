import React from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Explore from './components/Explore'
import Journal from './components/Journal'
import Footer from './components/Footer'
import './index.css'
function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Explore/>
      <Journal/>
      <Footer/>

    </div>
  )
}

export default App
