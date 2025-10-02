import React from 'react';
import { Link } from 'react-router-dom';
import bookIcon1 from '../../assets/images/resource/book-icon-1.png';

const Video = () => {
  return (
    <div className="bg-video-wrap">
      {/* social links */}
      <div className="banner-social-list">
        <span className="line" />
        <ul className="custom-ul">
          <li><Link to="#">FB</Link></li>
          <li><Link to="#">IN</Link></li>
          <li><Link to="#">YT</Link></li>
        </ul>
        <span className="line" />
      </div>

      {/* call link */}
      <div className="banner-call">
        <span className="line" />
        <ul className="call-ul">
          <li>
            <a href="tel:+88-123-123456">Booking : +88-123-123456</a>
          </li>
        </ul>
        <span className="line" />
      </div>

      {/* background video */}
      <video src={require('../../assets/video/restoria-preview.mp4')} loop muted autoPlay></video>

      {/* overlay bg */}
      <div className="overlay"></div>

      {/* content */}
      <div className="auto-container">
        <div className="content-box">
          <div className="content">
            <div className="inner">
              <h1>
                Where <br /> Taste Meets <br />
                <span>elegance</span>
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* CTA button */}
      <Link to="/book-table" className="book-btn">
        <span className="icon">
          <img
            src={bookIcon1}
            alt={bookIcon1}
            title="Book Now"
          />
        </span>
      </Link>
    </div>
  );
};

export default Video;
