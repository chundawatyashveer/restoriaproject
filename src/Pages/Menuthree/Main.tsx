import React, { useState, useEffect } from 'react'
// import Preloader from '../Globe/Preloader'
import Header from '../Globe/Header'
import Hiddennavbar from '../Globe/Hiddennavbar'
import Hiddenbar from '../Globe/Hiddenbar'
import First from './First'
import Second from './Second'
import Third from './Third'
import Reservation from '../Home/Resvation'
import Footer from '../Globe/Footer'
import Innerbanner from '../Globe/Innerbanner'
import bannerImage2 from '../../assets/images/background/banner-image-2.jpg';
import Scrolltop from '../Globe/scrolltop'
const Main = () => {
  const [isHiddenbarVisible, setIsHiddenbarVisible] = useState(false);

  const openHiddenbar = () => 
    setIsHiddenbarVisible(true);
  ;

  const closeHiddenbar = () => 
    setIsHiddenbarVisible(false);
  ;
  return (
    <>
    <div className="page-wrapper">
    {/* <Preloader/> */}
    <Header toggleHiddenbar={openHiddenbar}           />
    <div className="menu-backdrop"></div>
    <Hiddennavbar/>
    <div className="info-back-drop"></div>
    {isHiddenbarVisible && <Hiddenbar onClose={closeHiddenbar} />}
    <Innerbanner title="Menu Style 3" bannerImage={bannerImage2} />
    <First/>
    <Second/>
    <Third/>
    <Reservation/>
    <Footer />
    <Scrolltop />

    </div>
    </>
  )
}

export default Main