import React from 'react'
import "./See.css"
import seeimg from './../../assets/Images/Pink.png'
import { RiNumber1 } from "react-icons/ri";
import { RiNumber2 } from "react-icons/ri";
import { RiNumber3 } from "react-icons/ri";
import { RiNumber4 } from "react-icons/ri";


export default function See() {
  return (
    <div className='See'>

      <div data-aos="fade" data-aos-delay="200" className='left'>
        <h1>See the Big Picture</h1>
        <p>Area turns your data into clear, vibrant visuals that show you exactly what's happening in each region.</p>
        
        <div className='same'>
          <RiNumber1  size={14} color='#6F6F6F'/>
          <span>Spot Trends in Seconds: No more digging through numbers. </span>
        </div>

        <div className='same'>
          <RiNumber2  size={14}  color='#6F6F6F'/>
          <span>Get Everyone on the Same Page: Share easy-to-understand reports with your team. </span>
        </div>

        <div className='same'>
          <RiNumber3  size={14}  color='#6F6F6F'/>
          <span>Make Presentations Pop: Interactive maps and dashboards keep your audience engaged.</span>
        </div>

        <div className='diff'>
          <RiNumber4 size={14}  color='#6F6F6F'/>
          <span>Your Global Snapshot: Get a quick, clear overview of your entire operation.</span>
        </div>

        <a href='https://www.figma.com/sites/' target='_blank' className='btn4'>Discover More</a>

      </div>

      <div data-aos="fade" data-aos-delay="200" className='right'>
        <img src={seeimg} alt='Img' />
      </div>
      
    </div>
  )
}
