import React from 'react'
import "./Success.css"
import { RiNumber1 } from "react-icons/ri";
import { RiNumber2 } from "react-icons/ri";
import { RiNumber3 } from "react-icons/ri";

export default function Success() {
  return (
    <div className='Success' id='success'>

     <div data-aos="fade" data-aos-delay="200" className='DF'>
      <h1>Map Your Success</h1>
      <div>
      <a href='https://www.figma.com/sites/' target='_blank' className='btn'>Discover More</a>
      </div>
     </div>

     <div data-aos="fade" data-aos-delay="200" className='wrapper'>
     <div className='Parent'>

      <div className='Child-1'>
          <RiNumber1 size={50} color='#929292' className='icon'/>
         <div className='Most-child'>
           <span>Get Started</span>
          <p>With our intuitive setup, you’re up and running in minutes.</p>
         </div>
      </div>

       <div className='Child-1'>
          <RiNumber2 size={50} color='#929292' className='icon'/>
         <div className='Most-child'>
           <span>Customize and Configure</span>
          <p>Adapt Area to your specific requirements and preferences.</p>
         </div>
      </div>

       <div className='Child-1'>
          <RiNumber3 size={50} color='#929292' className='icon'/>
         <div className='Most-child'>
           <span>Grow Your Business</span>
          <p>Make informed decisions to exceed your goals.</p>
         </div>
      </div>

     </div>
     </div>

      
    </div>
  )
}
