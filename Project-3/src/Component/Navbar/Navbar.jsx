import React , { useState } from "react";
import "./Navbar.css";
import { GoArrowRight } from "react-icons/go";
import { FaBars } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  return (
    <div className="navbar">

      <div className="logo">
        <h2>Area</h2>
      </div>


      <ul className={`options ${open ? "active" : ""}`}>
        <li><a href="#benefits" onClick={toggleMenu} >Benefits</a></li>
        <li><a href="#choose" onClick={toggleMenu}>Specifications</a></li>
        <li><a href="#success" onClick={toggleMenu}>How-to</a></li>
        <li><a href="#contact" onClick={toggleMenu}>Contact Us</a></li>
        <button className="diff-btn"> <a href="https://www.figma.com/sites/" target="_blank">
            Learn More
          </a></button>
      </ul>

      <div className="btn-div">
        <button className="btn2">
          <a href="https://www.figma.com/sites/" target="_blank">
            Learn More
          </a>
          <GoArrowRight className="icon" />
        </button>
      </div>
      
      <div className="Bar" onClick={toggleMenu}>
        <FaBars size={20}  />
      </div>

    </div>
  );
}