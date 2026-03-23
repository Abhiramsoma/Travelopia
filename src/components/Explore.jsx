import React from 'react'
import './Explore.css'
function Explore() {
  return (
    <section className="explore">
        <h2>Explore the World</h2>

        <div className="cards">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" alt="" />
          <div className="card-overlay">
            <h3>Norway</h3>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e" alt="" />
          <div className="card-overlay">
            <h3>USA</h3>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="" />
          <div className="card-overlay">
            <h3>Austria</h3>
          </div>
        </div>
    </div>        
      
    </section>
  )
}

export default Explore
