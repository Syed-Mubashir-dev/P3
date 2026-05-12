import React from 'react'
import "./Area.css"
import { BsCheck2 } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";

export default function Area() {
  return (
    <div className='Area'>
      
      <div className='First-div'>

        <h2>Area</h2>


        <div className='First'>
          <BsCheck2 size={10} />
          <p>Ultra-fast browsing</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Advanced AI insights</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Seamless integration</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Advanced AI insights</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Ultra-fast browsing</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Full UTF-8 support</p>
        </div>
      </div>

      <div className='Sec-div'>

        <h2>WebSurge</h2>


        <div className='main'>
          <div className='First'>
          <BsCheck2 size={10} />
          <p>Fast browsing</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>Basic AI recommendations</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Restricts customization</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>Basic AI insights</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p> Fast browsing</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>Potential display errors</p>
        </div>

        </div>
          

      </div>

      <div className='Sec-div'>

        <h2>HyperView</h2>


        <div className='main'>
          <div className='First'>
          <BsCheck2 size={10} />
          <p>Moderate speeds</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>No AI assistance</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Steep learning curve</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>No AI assistance</p>
        </div>

        <div className='First'>
          <BsCheck2 size={10} />
          <p>Moderate speeds</p>
        </div>

        <div className='First'>
          <RxCross2 size={10} />
          <p>Partial UTF-8 support</p>
        </div>

        </div>
      </div>

    </div>
  )
}
