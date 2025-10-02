import React from 'react';
import { Link } from 'react-router-dom';
import mainchef1 from '../../assets/images/resource/mainchef1.jpg';
import mainchef2 from '../../assets/images/resource/mainchef2.jpg';
import mainchef3 from '../../assets/images/resource/mainchef3.jpg';
import chefcap from '../../assets/images/resource/chefcap.png';

const Chef = () => {
  return (
    <section className="chef-section-1 section-kt">
      <div className="auto-container">
        <div className="row clearfix">
          {/* Block */}
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12">
            <div className="title-box">
              <div className="subtitle">
                <span>meet the chef</span>
              </div>
              <h2>Mater Chef Lorenzo</h2>
              <p>
                A fine dine master chef crafts exquisite cuisine with precision,
                passion, creativity, and elegance, delivering unforgettable culinary
                experiences and refined flavors.
              </p>
              <div className="link-box">
                <Link to="/about" className="theme-btn btn-style-two clearfix">
                  <span className="btn-wrap">
                    <span className="text-one">meet our team</span>
                    <span className="text-two">meet our team</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Block */}
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12 ">
            <div className="chef-image image1 parallax-scene-2 ">
              <img
                data-depth="0.15"
                src={mainchef1}
                alt="Chef Lorenzo"
              />
            </div>
            <div className="round-stamp">
              <img
                data-depth="0.50"
                className="stamp_icon"
                src={chefcap}
                alt="Chef Cap"
              />
            </div>
          </div>

          {/* Block */}
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12">
            <div className="chef-image image2 parallax-scene-3">
              <img
                data-depth="0.50"
                src={mainchef2}
                alt="Chef Lorenzo Cooking"
              />
            </div>
            <div className="chef-image image3 parallax-scene-4">
              <img
                data-depth="0.50"
                src={mainchef3}
                alt="Chef Lorenzo Portrait"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chef;
