import React from 'react'
import "./Bigimg.css"
import heroimg from './../../assets/Images/Hero.png' 

export default function Bigimg() {
  return (
    <div data-aos="fade" data-aos-delay="200" className='Big-img'>
      <img src={heroimg} alt='Hero-img'  />
      
    </div>
  )
}
