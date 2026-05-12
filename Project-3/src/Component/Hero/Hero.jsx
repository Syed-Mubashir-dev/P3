import React from "react";
import "./Hero.css";
import img from "./../../assets/Images/Ipad2.png";
import img2 from "./../../assets/Images/Tablet-img.png";
import iphone from "./../../assets/Images/iphone.png";

export default function Hero() {
  return (
    <div className="Hero">
      <div className="Hero-Heading">
        <p>
          Browse <span>everything.</span>
        </p>
      </div>

      <div  className="Hero-Div">
        <picture>
          <source media="(max-width: 799px)" srcSet={iphone} />
          <source media="(max-width: 1280px)" srcSet={img2} />
          <img src={img} alt="Hero" />
        </picture>
      </div>
    </div>
  );
}
