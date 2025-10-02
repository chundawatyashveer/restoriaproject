import React from "react";
import { Link } from "react-router-dom";
import menus2 from "../../assets/images/resource/menus-2.jpg";

const Menusecond = () => {
  return (
    <div>
      <section className="menu-one">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="image-col col-lg-6 col-md-12 col-sm-12">
              <div className="inner">
                <div className="vertical-title"> Main Dish</div>
                <div className="image">
                  <img src={menus2} alt="menus2" />
                </div>
              </div>
            </div>
            <div className="menu-col col-lg-6 col-md-12 col-sm-12">
              <div className="inner">
                <div className="title-box">
                  <h4>Main Dishes</h4>
                </div>
                {/*Block*/}
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">
                            Roasted Salmon <span className="s-info">New</span>
                          </Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$25.50</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        flavorful, filled with panko bread crumbs, pine nuts,
                        parsley, sun-dried tomatoes, and cheese.
                      </Link>
                    </div>
                  </div>
                </div>
                {/*Block*/}
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">Baked Eggplant Parmesan</Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$25.50</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        Greek yogurt filling instead of a traditional cream
                        cheese one. it's every bit as delicious.
                      </Link>
                    </div>
                  </div>
                </div>
                {/*Block*/}
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">Steamed Crab Legs</Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$25.50</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        Drizzle these colorful skewers with an easy balsamic
                        reduction for a pop of sweet tangy flavor.
                      </Link>
                    </div>
                  </div>
                </div>
                {/*Block*/}
                <div className="dish-block">
                  <div className="inner-box">
                    <div className="title clearfix">
                      <div className="ttl clearfix">
                        <h6>
                          <Link to="#">Skirt Steak</Link>
                        </h6>
                      </div>{" "}
                      <span className="menu-list-line"> </span>{" "}
                      <div className="price">
                        <span>$25.50</span>
                      </div>
                    </div>
                    <div className="text desc">
                      <Link to="#">
                        flavorful, filled with panko bread crumbs, pine nuts,
                        parsley, sun-dried tomatoes, and cheese.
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
  );
};

export default Menusecond;