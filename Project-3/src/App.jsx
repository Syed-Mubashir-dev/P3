import React from 'react'
import { useEffect } from 'react';
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Trusted from './Component/Trusted/Trusted'
import Benefits from './Component/Benefits/Benefits'
import Amplify from './Component/Amplify/Amplify'
import Bigimg from './Component/Bigimg/Bigimg'
import See from './Component/See/See'
import Choose from './Component/Choose/Choose'
import Area from './Component/Area/Area'
import Smith from './Component/Smith/Smith'
import Success from './Component/Success/Success'
import Bigsec from './Component/Bigsec/Bigsec'
import Contact from './Component/Contact/Contact'
import Footer from './Component/Footer/Footer'

import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Trusted/>
      <Benefits/>
      <Amplify/>
      <Bigimg/>
      <See/>
      <Choose/>
      <Area/>
      <Smith/>
      <Success/>
      <Bigsec/>
      <Contact/>
      <Footer/>
    </div>
  )
}
