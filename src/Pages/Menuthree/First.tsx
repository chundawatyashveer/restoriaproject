import React from 'react'
import { Link } from 'react-router-dom'
import menus1 from '../../assets/images/resource/menus-1.jpg'

const First = () => {
  return (
    <div>
      <section className="menu-one alternate section-kt">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="image-col col-lg-6 col-md-12 col-sm-12">
              <div className="inner">
                <div className="vertical-title"> Starter</div>
                <div className="image">
                  <img src={menus1} alt="menus1" />
                </div>
              </div>
            </div>

            <div className="menu-col col-lg-6 col-md-12 col-sm-12">
              <div className="inner">
                <div className="title-box">
                  <h4>Appetizers</h4>
                </div>
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">Stuffed Mushrooms</Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$25.50</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        flavorful, filled with panko bread crumbs, pine nuts, parsley,
                        sun-dried tomatoes, and cheese.
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">
                            Jalapeno Poppers <span className="s-info">New</span>
                          </Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>
                      <div className="price">
                        <span>$40.00</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        Greek yogurt filling instead of a traditional cream cheese
                        one. it's every bit as delicious.
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">Caprese Skewers</Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$10.00</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        Drizzle these colorful skewers with an easy balsamic reduction
                        for a pop of sweet tangy flavor.
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">
                            Greek Salad <span className="s-info">NEW</span>
                          </Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>
                      <div className="price">
                        <span>$39.00</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        Tomatoes, green bell pepper, sliced cucumber onion, olives,
                        and feta cheese.
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default First