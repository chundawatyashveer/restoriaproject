import React from 'react';
import { Link } from 'react-router-dom';
import menuImage12 from '../../assets/images/resource/menu-image-12.png';
import menuImage2 from '../../assets/images/resource/menu-image-2.png';
import menuImage1 from '../../assets/images/resource/menu-image-1.png';
import menuImage3 from '../../assets/images/resource/menu-image-3.png';
import menuImage4 from '../../assets/images/resource/menu-image-4.png';
import menuImage11 from '../../assets/images/resource/menu-image-11.png';

const Second = () => {
  return (
    <section className="menu-two alt-bg section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>fresh &amp; hygine</span>
          </div>
          <h2>Main Dishes</h2>
        </div>
        <div className="row clearfix">

          <div className="menu-col col-lg-6 col-md-12 col-sm-12">
            <div className="inner">

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage11} alt= {menuImage11} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6><Link to="#">Greek Salad</Link></h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$25.50</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Tomatoes, green bell pepper, sliced cucumber onion, olives,
                      and feta cheese.
                    </Link>
                  </div>
                </div>
              </div>

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage12} alt={menuImage12} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Lasagne <span className="s-info">SEASONAL</span></Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$40.00</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Vegetables, cheeses, ground meats, tomato sauce, seasonings
                      and spices
                    </Link>
                  </div>
                </div>
              </div>

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage1} alt={menuImage1} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6><Link to="#">Butternut Pumpkin</Link></h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$10.00</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Typesetting industry lorem Lorem Ipsum is simply dummy text of
                      the priand.
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="menu-col col-lg-6 col-md-12 col-sm-12">
            <div className="inner">

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage2} alt={menuImage2} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Tokusen Wagyu <span className="s-info">NEW</span></Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$39.00</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Vegetables, cheeses, ground meats, tomato sauce, seasonings
                      and spices.
                    </Link>
                  </div>
                </div>
              </div>

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage3} alt={menuImage3} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6><Link to="#">Olivas Rellenas</Link></h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$25.00</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Avocados with crab meat, red onion, crab salad stuffed red
                      bell pepper and green bell pepper.
                    </Link>
                  </div>
                </div>
              </div>

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage4} alt={menuImage4} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6><Link to="#">Opu Fish</Link></h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price"><span>$49.00</span></div>
                  </div>
                  <div className="text desc">
                    <Link to="#">
                      Vegetables, cheeses, ground meats, tomato sauce, seasonings
                      and spices
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Second;
