import React from 'react'
import formImg1 from '../../assets/images/resource/form-img-1.jpg';
import formImg2 from '../../assets/images/resource/form-img-2.jpg';
import { Link } from 'react-router-dom';

const Reservation = () => {
  return (
    <div>
      <section className="reserve-section style-two reserve-page-2 section-kt">
        <div className="auto-container">
          <div className="outer-box">
            <div className="row clearfix">
              {/* Form */}
              <div className="reserv-col form-col col-lg-6 col-md-12 col-sm-12">
                <div className="inner">
                  <div className="title-box centered">
                    <div className="subtitle">
                      <span>Online reservation</span>
                    </div>
                    <h2>Book A Table</h2>
                    <div className="request-info">
                      Booking request <Link to="#">+88-123-123456</Link> or fill out the
                      order form
                    </div>
                  </div>
                  <div className="default-form reservation-form">
                    <form method="post" action="/">
                      <div className="row clearfix">
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <div className="field-inner">
                            <input
                              type="text"
                              name="fieldname"
                              defaultValue=""
                              placeholder="Your Name"
                            
                            />
                          </div>
                        </div>
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <div className="field-inner">
                            <input
                              type="text"
                              name="fieldname"
                              defaultValue=""
                              placeholder="Phone Number"
                            
                            />
                          </div>
                        </div>
                        <div className="form-group col-lg-4 col-md-6 col-sm-12">
                          <div className="field-inner">
                            <span className="alt-icon far fa-user" />
                            <select className="l-icon">
                              <option>1 Person</option>
                              <option>2 Person</option>
                              <option>3 Person</option>
                              <option>4 Person</option>
                              <option>5 Person</option>
                              <option>6 Person</option>
                              <option>7 Person</option>
                            </select>
                            <span className="arrow-icon far fa-angle-down" />
                          </div>
                        </div>
                        <div className="form-group col-lg-4 col-md-6 col-sm-12">
                          <div className="field-inner">
                            <span className="alt-icon far fa-calendar" />
                            <input
                              className="l-icon datepicker"
                              type="text"
                              name="fieldname"
                              defaultValue=""
                              placeholder="DD-MM-YYYY"
                           
                            />
                            <span className="arrow-icon far fa-angle-down" />
                          </div>
                        </div>
                        <div className="form-group col-lg-4 col-md-12 col-sm-12">
                          <div className="field-inner">
                            <span className="alt-icon far fa-clock" />
                            <select className="l-icon">
                              <option>08 : 00 am</option>
                              <option>09 : 00 am</option>
                              <option>10 : 00 am</option>
                              <option>11 : 00 am</option>
                              <option>12 : 00 pm</option>
                              <option>01 : 00 pm</option>
                              <option>02 : 00 pm</option>
                              <option>03 : 00 pm</option>
                              <option>04 : 00 pm</option>
                              <option>05 : 00 pm</option>
                              <option>06 : 00 pm</option>
                              <option>07 : 00 pm</option>
                              <option>08 : 00 pm</option>
                              <option>09 : 00 pm</option>
                              <option>10 : 00 pm</option>
                            </select>
                            <span className="arrow-icon far fa-angle-down" />
                          </div>
                        </div>
                        <div className="form-group col-lg-12 col-md-12 col-sm-12">
                          <div className="field-inner">
                            <textarea
                              name="fieldname"
                              placeholder="Message"
                            
                              defaultValue={""}
                            />
                          </div>
                        </div>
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
              {/* image left */}
              <div className="reserv-col img-col col-lg-3 col-md-6 col-sm-12">
                <div className="form-image">
                  <img src={formImg1} alt="formImg1" />
                </div>
              </div>
              {/* image right */}
              <div className="reserv-col last img-col col-lg-3 col-md-6 col-sm-12">
                <div className="form-image">
                  <img src={formImg2} alt="formImg2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Reservation;