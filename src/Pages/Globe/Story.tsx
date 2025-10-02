import React from 'react'
import sideimgFood from '../../assets/images/resource/sideimg-food.png';
import tagImg1 from '../../assets/images/resource/tag-img1.png';
import tagImg2 from '../../assets/images/resource/tag-img2.png';
import tagImg3 from '../../assets/images/resource/tag-img3.png';
import hygienic from '../../assets/images/resource/hygienic.png';
import ambiance from '../../assets/images/resource/ambiance.png';
import image1 from '../../assets/images/resource/image-1.jpg';

const Story = () => {
  return (
    <section className="story-section home-page section-kt">
  {/* side image */}
  <div className="side-image storyside-img">
    <img src={sideimgFood} alt={sideimgFood} title="image" />
  </div>
  <div className="auto-container">
    <div className="title-box centered">
      <div className="subtitle">
        <span>our story</span>
      </div>
      <h2>
        Enjoy Every Moment with Tasty{" "}
        <span className="theme_color">
          {" "}
          <img
            src={tagImg1}
            alt={tagImg1}
            title="image"
          />{" "}
          Breakfast
        </span>
        , Hearty{" "}
        <span className="theme_color">
          {" "}
          <img
            src={tagImg2}
            alt={tagImg2}
            title="image"
          />{" "}
          Mains
        </span>{" "}
        &amp;{" "}
        <span className="theme_color">
          {" "}
          <img
            src={tagImg3}
            alt={tagImg3}
            title="image"
          />{" "}
          Drinks{" "}
        </span>{" "}
      </h2>
    </div>
    <div className="row clearfix">
      {/*Col*/}
      <div className="text-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
        <div
          className="inner wow fadeInLeft"
          data-wow-duration="1500ms"
          data-wow-delay="0ms"
        >
          <div className="text">
            {" "}
            Lorem Ipsum is simply dummy text of the printingand typesetting
            industry lorem Ipsum has been the industrys standard dummy text ever
            since the when an unknown printer took a galley of type and
            scrambled it to make a type specimen book It has survived not only
            five centuries, but also the leap into.
          </div>
          <div className="feature-info">
            <div className="feature-info-box">
              <div className="feature-title">
                <img src={hygienic} alt={hygienic} />
                <h6>
                  Hygienic <br /> Food{" "}
                </h6>
              </div>
              <div className="infotext">
                {" "}
                Lorem Ipsum is simply dummy text of the printing and type
                setting dummy text.
              </div>
            </div>
            <div className="feature-info-box">
              <div className="feature-title">
                <img src={ambiance} alt={ambiance} />
                <h6>
                  fresh <br /> Ambience{" "}
                </h6>
              </div>
              <div className="infotext">
                {" "}
                Lorem Ipsum is simply dummy text of the printing and type
                setting dummy text.
              </div>
            </div>
          </div>
          <div className="booking-info">
            <div className="bk-title">
              Booking Request : <br />
              <a className="bk-no" href="tel:+80-400-123456">
                +80 (400) 123 4567
              </a>
            </div>
            <div className="link-box">
              <a
                href="/booktable"
                className="theme-btn btn-style-two clearfix"
              >
                <span className="btn-wrap">
                  <span className="text-one">book a table</span>
                  <span className="text-two">book a table</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      {/*Col*/}
      <div className="image-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
        <div
          className="inner wow fadeInRight"
          data-wow-duration="1500ms"
          data-wow-delay="0ms"
        >
          <div className="images parallax-scene-1">
            <div className="image" data-depth="0.15">
              <img src={image1} alt={image1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default Story