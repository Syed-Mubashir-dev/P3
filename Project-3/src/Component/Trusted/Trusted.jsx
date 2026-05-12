import React from 'react'
import "./Trusted.css"
import logo from "./../../assets/Images/change.png"
import logo2 from "./../../assets/Images/change2.png"
import logo3 from "./../../assets/Images/change3.png"
import logo4 from "./../../assets/Images/change4.png"
import logo5 from "./../../assets/Images/change5.png"
import logo6 from "./../../assets/Images/change6.png"


export default function Trusted() {
  return (
    <div data-aos="fade" data-aos-delay="200" className='Trusted'>

      <p>Trusted by:</p>

      <div className='logos'>

        <img src={logo} alt='img' />
        <img src={logo2} alt='img' />
        <img src={logo3} alt='img' />
        <img src={logo4} alt='img' />
        <img src={logo5} alt='img' />
        <img src={logo6} alt='img' />

      </div>


      
    </div>
  )
}
