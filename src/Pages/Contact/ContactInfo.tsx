import React from 'react';
import restaurant from '../../assets/images/resource/restaurant.jpg';

const ContactInfo = () => {
  return (
    <section className="contact-page section-kt">
      {/* Location form Section */}
      <div className="auto-container">
        <div className="c-page-form-box">
          <div className="row clearfix">

            {/* Image Section */}
            <div className="loc-block info-block col-lg-5 col-md-12 col-sm-12">
              <div className="contact-image">
                <img src={restaurant} alt={restaurant} />
              </div>
              <h5>Visit Us</h5>
              <div className="text">
                Restoria, Arrondissement, Paris 9578 <br /><br />
                <span className="c-info-ttl">Lunch Time</span> - 10:00 am – 3:30 pm <br />
                <span className="c-info-ttl">Dinner Time</span> - 08:00 pm – 10:30 pm <br /><br />
                <span className="more-link">
                  Booking: <a href="tel:+85-123-456789">+85-123-456789</a>
                </span><br />
                <span className="more-link">
                  Email: <a href="mailto:booking@gmail.com">booking@gmail.com</a>
                </span>
              </div>
            </div>

            {/* Vertical Line */}
            <div className="col-12 col-md-1 d-flex justify-content-center middle-line-wrapper">
              <div className="middle-line-container">
                <div className="dot top-dot" />
                <div className="v-line" />
                <div className="dot bottom-dot" />
              </div>
            </div>

            {/* Form Section */}
            <div className="loc-block col-lg-6 col-md-12 col-sm-12">
              <div className="form-side">
                <div className="title-box centered">
                  <div className="subtitle">
                    <span>Write to us</span>
                  </div>
                  <h2>Message Us</h2>
                  <div className="text desc">
                    Contact us - we aim to reply within 24 hours and are happy to help!
                  </div>
                </div>

                <div className="default-form reservation-form">
                  <form method="post" action="#">
                    <div className="clearfix">

                      <div className="form-group">
                        <div className="field-inner">
                          <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <div className="field-inner">
                          <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <div className="field-inner">
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <div className="field-inner">
                          <textarea
                            name="message"
                            placeholder="Special Request"
                            required
                            defaultValue=""
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <button
                          type="submit"
                          className="theme-btn btn-style-one clearfix"
                        >
                          <span className="btn-wrap">
                            <span className="text-one">Send your message</span>
                            <span className="text-two">Send your message</span>
                          </span>
                        </button>
                      </div>

                    </div>
                  </form>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
