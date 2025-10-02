import React from 'react';
import { Link } from 'react-router-dom';
import team1 from '../../assets/images/resource/team-1.jpg';
import team2 from '../../assets/images/resource/team-2.jpg';
import team3 from '../../assets/images/resource/team-3.jpg';

const Teamsec = () => {
  return (
    <>
    <section className="team-section section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>our team</span>
          </div>
          <h2>Meet Our Team</h2>
        </div>

        <div className="row justify-content-center clearfix">
          {/* Block */}
          <div className="team-block col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="0ms"
            >
              <div className="image">
                <img src={team1} alt= {team1}  />
                <div className="overlay-box">
                  <div className="overlay-inner">
                    <ul className="social-box">
                      <li>
                        <a href="https://www.facebook.com/" className="fab fa-facebook-f" />
                      </li>
                      <li>
                        <a href="https://www.twitter.com/" className="fab fa-twitter" />
                      </li>
                      <li>
                        <a href="https://dribbble.com/" className="fab fa-dribbble" />
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/" className="fab fa-linkedin" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <h5>
                <Link to="/menuone">James Anderson</Link>
              </h5>
              <div className="designation">Master chef</div>
              <div className="text desc">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry has been.
              </div>
            </div>
          </div>

          {/* Block */}
          <div className="team-block col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="300ms"
            >
              <div className="image">
                <img src={team2} alt={team2}  />
                <div className="overlay-box">
                  <div className="overlay-inner">
                    <ul className="social-box">
                      <li>
                        <a href="https://www.facebook.com/" className="fab fa-facebook-f" />
                      </li>
                      <li>
                        <a href="https://www.twitter.com/" className="fab fa-twitter" />
                      </li>
                      <li>
                        <a href="https://dribbble.com/" className="fab fa-dribbble" />
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/" className="fab fa-linkedin" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <h5>
                <Link to="/menuone">Smith Miller</Link>
              </h5>
              <div className="designation">Master chef</div>
              <div className="text desc">
                Lorem Ipsum is simply dummy printing and typeset industry lorem
                Ipsum the industrys.
              </div>
            </div>
          </div>

          {/* Block */}
          <div className="team-block col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div
              className="inner-box wow fadeInUp"
              data-wow-duration="1500ms"
              data-wow-delay="600ms"
            >
              <div className="image">
                <img src={team3} alt= {team3} />
                <div className="overlay-box">
                  <div className="overlay-inner">
                    <ul className="social-box">
                      <li>
                        <a href="https://www.facebook.com/" className="fab fa-facebook-f" />
                      </li>
                      <li>
                        <a href="https://www.twitter.com/" className="fab fa-twitter" />
                      </li>
                      <li>
                        <a href="https://dribbble.com/" className="fab fa-dribbble" />
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/" className="fab fa-linkedin" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <h5>
                <Link to="/menuone">Wilson Moore</Link>
              </h5>
              <div className="designation">Master chef</div>
              <div className="text desc">
                Lorem Ipsum is simply dummy printing and typeset industry lorem
                Ipsum has.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Teamsec;
