import React from 'react';
import { Link } from 'react-router-dom';
import mainchef from '../../assets/images/resource/mainchef.jpg';
import mainchefside from '../../assets/images/resource/mainchef-side.jpg';
import chefcap from '../../assets/images/resource/chefcap.png';

const Chefsec = () => {
  return (
    <section className="chef-section section-kt">
      <div className="auto-container">
        <div className="row clearfix">
          <div className="title-box centered">
            <div className="subtitle">
              <span>meet the chef</span>
            </div>
            <h2>
              Master Chef Creations Designed to Elevate Your Dining Experience with
              Flawless Favor and Artistry.
            </h2>
          </div>

          {/* Col */}
          <div className="content-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
            <div
              className="inner clearfix wow fadeInRight"
              data-wow-duration="1500ms"
              data-wow-delay="0ms"
            >
              <div className="content-box">
                <div className="title-box">
                  <h5>
                    Mater Chef <br />{" "}
                    <span className="theme_color"> Lorenzo Oliver </span>
                  </h5>
                  <div className="text">
                    Lorem Ipsum is simply dummy text of the printing and typesetting
                    ind ustry lorem Ipsum has been the industrys standard dummy text
                    ever since the when an unknown printer took a galley of type and
                    scrambled it to make a type specimen book. It has survived not
                    only five centuries, but also the leap.
                  </div>
                </div>

                <div className="link-box">
                  <Link to="/about" className="theme-btn btn-style-two clearfix">
                    <span className="btn-wrap">
                      <span className="text-one">meet our team</span>
                      <span className="text-two">meet our team</span>
                    </span>
                  </Link>
                </div>

                <div
                  className="side-image parallax-scene-2 wow fadeInLeft"
                  data-wow-duration="1500ms"
                  data-wow-delay="0ms"
                >
                  <div className="image" data-depth="0.15">
                    <img src={mainchefside}  alt={mainchefside}/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col */}
          <div className="image-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
            <div
              className="inner parallax-scene-1 wow fadeInLeft"
              data-wow-duration="1500ms"
              data-wow-delay="0ms"
            >
              <div className="image" data-depth="0.15">
                <img src={mainchef} alt={mainchef} />
              </div>
            </div>
            <div className="round-stamp-2">
              <img
                data-depth="0.50"
                className="stamp_icon"
                src={chefcap}
                alt={chefcap}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chefsec;
