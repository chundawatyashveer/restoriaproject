import React from 'react';
import { Link } from 'react-router-dom';

const Lastfooter = () => {
  return (
    <footer className="bottom_footer">
      <div className="auto-container">
        <div className="row clearfix">

          <div className="col-lg-4 col-md-4 col-sm-12">
            <p>© 2025 All Rights Reserved</p>
          </div>

          <div className="col-lg-4 col-md-4 col-sm-12">
            <ul className="social_media">
              <li>
                <a
                  href="https://www.facebook.com/"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-facebook-f" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-instagram" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.pinterest.com/"
                  aria-label="Pinterest"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-pinterest-p" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-youtube" />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-4 col-sm-12">
            <p className="developer_text">
              Crafted by{' '}
              <a
                href="https://themeforest.net/user/kalanidhithemes/portfolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kalanidhi Themes
              </a>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Lastfooter;
