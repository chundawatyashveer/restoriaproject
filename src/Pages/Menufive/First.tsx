import React from 'react';
import { Link } from 'react-router-dom';
import menuImage6 from '../../assets/images/resource/menu-image-6.png';
import menuImage8 from '../../assets/images/resource/menu-image-8.png';
import menuImage9 from '../../assets/images/resource/menu-image-9.png';
import menuImage10 from '../../assets/images/resource/menu-image-10.png';
import menuImage7 from '../../assets/images/resource/menu-image-7.png';

const First = () => {
  return (
    <section className="menu-two section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>STARTER MENU</span>
          </div>
          <h2>Appetizers</h2>
        </div>
        <div className="row clearfix">

          <div className="menu-col col-lg-6 col-md-12 col-sm-12">
            <div className="inner">
              {/* Dish Block */}
              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage6} alt={menuImage6}/>
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Greek Salad</Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$25.50</span>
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

              <div className="dish-block">
                <div className="inner-box">
                  <div className="dish-image">
                    <Link to="#">
                      <img src={menuImage6} alt={menuImage6} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">
                          Lasagne <span className="s-info">SEASONAL</span>
                        </Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$40.00</span>
                    </div>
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
                      <img src={menuImage7} alt={menuImage7} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Butternut Pumpkin</Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$10.00</span>
                    </div>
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
                      <img src={menuImage8} alt={menuImage8} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">
                          Tokusen Wagyu <span className="s-info">NEW</span>
                        </Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$39.00</span>
                    </div>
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
                      <img src={menuImage9} alt={menuImage9} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Olivas Rellenas</Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$25.00</span>
                    </div>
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
                      <img src={menuImage10} alt={menuImage10} />
                    </Link>
                  </div>
                  <div className="title clearfix">
                    <div className="ttl clearfix">
                      <h6>
                        <Link to="#">Opu Fish</Link>
                      </h6>
                    </div>
                    <span className="menu-list-line"> </span>
                    <div className="price">
                      <span>$49.00</span>
                    </div>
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

export default First;
