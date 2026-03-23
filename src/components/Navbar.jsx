import React from 'react'
import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
        <div className="nav-left">
            <a>Home</a>
            <a>About</a>
        </div>

        <div className="nav-logo">Explore</div>
        
        <div className="nav-right">
            <a>Journal</a>
            <a>Search</a>
        </div>
      
    </nav>
  )
}

export default Navbar
