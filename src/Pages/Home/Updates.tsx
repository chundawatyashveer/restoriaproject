import React from 'react'
import { Link } from 'react-router-dom'
import news2 from '../../assets/images/resource/news-2.jpg'
import news1 from '../../assets/images/resource/news-1.jpg'
import news3 from '../../assets/images/resource/news-3.jpg'

const Updates = () => {
  return (
    <section className="news-section section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>recent updates</span>
          </div>
          <h2>Latest Blog Post</h2>
        </div>
        <div className="row justify-content-center clearfix">
          {/* Block */}
          <div className="news-block col-lg-4 col-md-6 col-sm-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="0ms"
            >
              <div className="image-box">
                <div className="image rounded">
                  <Link to="#">
                    <img src={news2} alt={news2} />
                  </Link>
                </div>
                <div className="over-content">
                  <div className="date">
                    30 <span>May | 2025</span>
                  </div>
                  <div className="cat">Food, flavour</div>
                  <h5>
                    <Link to="/menuone">  
                      Flavour so good you'll try to eat with your eyes.
                    </Link>
                  </h5>
                </div>
              </div>
            </div>
          </div>

          {/* Block */}
          <div className="news-block col-lg-4 col-md-6 col-sm-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="300ms"
            >
              <div className="image-box">
                <div className="image">
                  <Link to="#">
                    <img src={news1} alt={news1} />
                  </Link>
                </div>
                <div className="over-content">
                  <div className="date">
                    25 <span>May | 2025</span>
                  </div>
                  <div className="cat">healthy food</div>
                  <h5>
                    <Link to="/menuone">    
                      Flavour so good you'll try to eat with your eyes.
                    </Link>
                  </h5>
                </div>
              </div>
            </div>
          </div>

          {/* Block */}
          <div className="news-block col-lg-4 col-md-6 col-sm-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="600ms"
            >
              <div className="image-box">
                <div className="image rounded">
                  <Link to="#">
                    <img src={news3} alt={news3} />
                  </Link>
                </div>
                <div className="over-content">
                  <div className="date">
                    18 <span>May | 2025</span>
                  </div>
                  <div className="cat">recipie</div>
                  <h5>
                      <Link to="/menuone">
                      Flavour so good you'll try to eat with your eyes.
                    </Link>
                  </h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lower-link-box text-center">
          <Link to="/" className="theme-btn btn-style-two clearfix">
            <span className="btn-wrap">
              <span className="text-one">Read more blog</span>
              <span className="text-two">Read more blog</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Updates
