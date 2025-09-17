import React from 'react';
import Navebar from './Navebar';
import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import Footer from './Footer';

function LandingPage() {
    const navigate=useNavigate();
  return (
    <div className="font-sans bg-gray-50">
      <Navebar/>
      <Hero/>
    <Footer/>
    </div>
  );
}

export default LandingPage;
