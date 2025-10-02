//import React from 'react';
//import logo from './logo.svg';
import React, { useEffect } from 'react';
import './App.css';
import AppRouters from './Routes/Index';

import './assets/css/animate.css';
import './assets/css/bootstrap.css';
import './assets/css/custom-animate.css';
import './assets/css/font-awesome.css';
import './assets/css/global.css';
import './assets/css/jquery-ui.css';
import './assets/css/jquery.fancybox.min.css';
import './assets/css/preloader.css';
import './assets/css/responsive.css';
import './assets/css/simple-line-icons.css';
import './assets/css/style.css';
import './assets/css/swiper.css';
// @ts-ignore
import {WOW }from 'wowjs';

function App() {
  useEffect(() => {
    // Initialize WOW.js for scroll animations
    const wow = new WOW({
      live: false
    });
    wow.init();
  }, []);

  return (
    <div className="App">
      <AppRouters />
    </div>
  );
}

export default App;