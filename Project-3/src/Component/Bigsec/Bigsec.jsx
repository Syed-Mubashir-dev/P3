import React from 'react'
import "./Bigsec.css"
import bigimg from "./../../assets/Images/big1.png"

export default function Bigsec() {
  return (
    <div data-aos="fade" data-aos-delay="200" className='Bigsec'>
      <img src={bigimg} alt='img' />
    </div>
  )
}
