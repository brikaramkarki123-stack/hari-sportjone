import React from 'react';
import { Routes, Route } from "react-router-dom"; 
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './component/Home';
import Contact from './component/Contact';
import About from './component/Aboutus'; // 
import Services from './component/Services';

function App() {
  return (
    <>
      <Navbar/>
      
       
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
       
        <Route path="/Aboutus" element={<About />} />
        <Route path="/Services" element={<Services />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
