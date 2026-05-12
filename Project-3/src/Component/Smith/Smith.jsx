import React from 'react'
import "./Smith.css"
import pic from "./../../assets/Images/secondlast.png"

export default function Smith() {
  return (
    <div className='Smith'>

      <div data-aos="fade" data-aos-delay="200" className='Left-2'>
        <img src={pic} alt='Picture' />
      </div>

      <div data-aos="fade" data-aos-delay="200" className='Right-2'>
        <h2>“I was skeptical, but Area has completely transformed the way I manage my business. The data visualizations are so clear and intuitive, and the platform is so easy to
         use. I can't imagine running my company without it.”</h2>
         <span>John Smith</span>
         <p>Head of Data</p>
      </div>
      
    </div>
  )
}
