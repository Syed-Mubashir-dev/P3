import React from 'react'
import "./Amplify.css"
import { MdOutlineCable } from "react-icons/md";
import { BiWorld } from "react-icons/bi";
import { BsPersonPlusFill } from "react-icons/bs";
import { GiStaticWaves } from "react-icons/gi";

export default function Amplify() {
  return (
    <div className='Amplify'>

      <div data-aos="fade" data-aos-delay="200" className='divs'>

      <div className='Box-1'>
        <MdOutlineCable size={23}/>
        <h3>Amplify Insights</h3>
        <p>Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.</p>
      </div>


       <div className='Box-1'>
        <BiWorld size={23}/>
        <h3>Control Your Global Presence</h3>
        <p>Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere.</p>
      </div>


       <div className='Box-1'>
        <BsPersonPlusFill size={23}/>
        <h3>Remove Language Barriers</h3>
        <p>Adapt to diverse markets with built-in localization for clear communication and enhanced user experience.</p>
      </div>


       <div className='Box-1' id='box-1'>
        <GiStaticWaves size={23}/>
        <h3>Visualize Growth</h3>
        <p>Generate precise, visually compelling reports that illustrate your growth trajectories across all regions.</p>
      </div>

      </div>
      
    </div>
  )
}
