import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from '../Pages/Home/Main';
import About from '../Pages/About/main';
import Booktableoption from '../Pages/Booktableoption/main';
import Booktable from '../Pages/Booktable/main';
import Chef from '../Pages/Chef/Main';
import Contact from '../Pages/Contact/Main';
import Gallery from '../Pages/Gallery/Main';
import Menuone from '../Pages/Menuone/Main';
import Menutwo from '../Pages/Menutwo/Main';
import Menuthree from '../Pages/Menuthree/Main';
import Menufour from '../Pages/Menufour/Main';
import Menufive from '../Pages/Menufive/Main';




 
const AppRouters = () => {
  return (
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/booktableoption" element={<Booktableoption/>} />
        <Route path="/booktable" element={<Booktable/>} />
        <Route path="/chef" element={<Chef/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/menuone" element={<Menuone/>} />
        <Route path="/menutwo" element={<Menutwo/>} />
        <Route path="/menuthree" element={<Menuthree/>} />
        <Route path="/menufour" element={<Menufour/>} />
        <Route path="/menufive" element={<Menufive/>} />    
        
        
        
 
      
    </Routes>
  )
}

export default AppRouters