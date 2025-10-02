import React, { useState, useEffect } from 'react'
// import Preloader from '../Globe/Preloader'
import Header from '../Globe/Header'
import Hiddennavbar from '../Globe/Hiddennavbar'
import Hiddenbar from '../Globe/Hiddenbar'
import Innerbanner from '../Globe/Innerbanner'
import Ourstory from './Ourstory'
import Intro from '../Globe/Intro'
import Whyus from './Whyus'
import Chef from './Chef'
import Servicesec from '../Globe/Servicesec'
import Testimonial from './testimonial'
import Gallery from '../Globe/Gallery'
import Footer from '../Globe/Footer'
import { Link } from 'react-router-dom'  
import Scrolltop from '../Globe/scrolltop'
  

const Main = () => {
  const [isHiddenbarVisible, setIsHiddenbarVisible] = useState(false);

    const openHiddenbar = () => 
    setIsHiddenbarVisible(true);
  ;

  const closeHiddenbar = () => 
    setIsHiddenbarVisible(false);
  ;

  const getActiveClass = (path: string) => {
    return window.location.pathname === path ? 'current' : '';
  };

  const getActiveClassForDropdown = (paths: string[]) => {
    return paths.some((p: string) => window.location.pathname.startsWith(p)) ? 'current' : '';
  };

  return (
    <>
      {/* <Preloader/> */}
      <div className="page-wrapper">
        <Header toggleHiddenbar={openHiddenbar} />
        <div className="menu-backdrop"></div>
        <Hiddennavbar />
        <div className="info-back-drop"></div>
        {isHiddenbarVisible && <Hiddenbar onClose={closeHiddenbar} />}
        <Innerbanner title="About Us" />
        <Ourstory />
        <Intro />
        <Whyus />
        <Chef />
        <Servicesec />
        <Testimonial />
        <Gallery />
        <Footer />
        <Scrolltop />
      </div>
    </>
  )
}

export default Main