import React from 'react'
import "./Footer.css"
import men from "./../../assets/Images/men.png"

export default function Footer() {
  return (
    <div className='Footer'>

      <ul className='opts'>
        <li><a href='#benefits'>Benefits</a></li>
        <li><a href='#choose'>Specifications</a></li>
        <li><a href='#success'>How-to</a></li>
      </ul>

      <div className='parent1'>

        <div className='child1'>
        <img src={men} alt="men-img" />
        <p>© Area.</p>
        <span>2025</span>
      </div>

      <p>All Rights Reserved</p>

      </div>
      
    </div>
  )
}
