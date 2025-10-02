import React from 'react';
import { Link } from 'react-router-dom';
import image10 from '../../assets/images/background/image-10.jpg';

const Resvation = () => {
  return (
    <section className="reserve-section style-two section-kt">
      <div
        className="image-layer"
        style={{ backgroundImage: `url(${image10})` }}
      />
      <div className="auto-container">
        <div className="outer-box">
          <div className="row clearfix">
            <div className="reserv-col col-lg-8 col-md-12 col-sm-12 mx-auto">
              <div className="inner">
                <div className="title-box centered">
                  <div className="subtitle">
                    <span>Online reservation</span>
                  </div>
                  <h2>Book A Table</h2>
                  <div className="request-info">
                    Booking request{" "}
                    <Link to="#">+88-123-123456</Link> or fill out the order form
                  </div>
                </div>

                <div className="default-form reservation-form">
                  <form method="post" action="index.html">
                    <div className="row clearfix">
                      {/* Name */}
                      <div className="form-group col-lg-6 col-md-6 col-sm-12">
                        <div className="field-inner">
                          <input
                            type="text"
                            name="fieldname"
                            defaultValue=""
                            placeholder="Your Name"
                            required
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="form-group col-lg-6 col-md-6 col-sm-12">
                        <div className="field-inner">
                          <input
                            type="text"
                            name="fieldname"
                            defaultValue=""
                            placeholder="Phone Number"
                            required
                          />
                        </div>
                      </div>

                      {/* People */}
                      <div className="form-group col-lg-4 col-md-6 col-sm-12">
                        <div className="field-inner">
                          <span className="alt-icon far fa-user" />
                          <select className="l-icon">
                            {[...Array(7)].map((_, i) => (
                              <option key={i}>{i + 1} Person</option>
                            ))}
                          </select>
                          <span className="arrow-icon far fa-angle-down" />
                        </div>
                      </div>

                      {/* Date */}
                      <div className="form-group col-lg-4 col-md-6 col-sm-12">
                        <div className="field-inner">
                          <span className="alt-icon far fa-calendar" />
                          <input
                            className="l-icon datepicker"
                            type="text"
                            name="fieldname"
                            defaultValue=""
                            placeholder="DD-MM-YYYY"
                            required
                            readOnly
                          />
                          <span className="arrow-icon far fa-angle-down" />
                        </div>
                      </div>

                      {/* Time */}
                      <div className="form-group col-lg-4 col-md-12 col-sm-12">
                        <div className="field-inner">
                          <span className="alt-icon far fa-clock" />
                          <select className="l-icon">
                            {[
                              "08 : 00 am", "09 : 00 am", "10 : 00 am",
                              "11 : 00 am", "12 : 00 pm", "01 : 00 pm",
                              "02 : 00 pm", "03 : 00 pm", "04 : 00 pm",
                              "05 : 00 pm", "06 : 00 pm", "07 : 00 pm",
                              "08 : 00 pm", "09 : 00 pm", "10 : 00 pm"
                            ].map((time, index) => (
                              <option key={index}>{time}</option>
                            ))}
                          </select>
                          <span className="arrow-icon far fa-angle-down" />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="form-group col-lg-12 col-md-12 col-sm-12">
                        <div className="field-inner">
                          <textarea
                            name="fieldname"
                            placeholder="Message"
                            required
                            defaultValue=""
                          />
                        </div>
                      </div>

                      {/* Submit */}
                      <div className="form-group col-lg-12 col-md-12 col-sm-12">
                        <div className="field-inner">
                          <button
                            type="submit"
                            className="theme-btn btn-style-one clearfix"
                          >
                            <span className="btn-wrap">
                              <span className="text-one">book a table</span>
                              <span className="text-two">book a table</span>
                            </span>
                          </button>
                        </div>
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

export default Resvation;
