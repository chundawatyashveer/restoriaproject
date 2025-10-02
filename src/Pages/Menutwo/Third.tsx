import React from 'react'
import { Link } from 'react-router-dom'
import dessertdish1 from '../../assets/images/resource/dessertdish1.png'
import dessertdish1Special from '../../assets/images/resource/dessertdish1-special.png'
import dessertdish2 from '../../assets/images/resource/dessertdish2.png'
import dessertdish3 from '../../assets/images/resource/dessertdish3.png'
import dessertdish4 from '../../assets/images/resource/dessertdish4.png'
import dessertdish5 from '../../assets/images/resource/dessertdish5.png'

const Third = () => { 
  return (
    <div>
      <section className="special-offer-two section-kt">
        <div className="auto-container">
          <div className="title-box centered">
            <div className="subtitle">
              <span>Delights</span>
            </div>
            <h2>Desserts</h2>
          </div>
          <div className="row clearfix">  
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="0ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish1} alt="dessertdish1" />
                  </Link>
                </div>
                <h5>
                  <Link to="/menufirst">Roasted Salmon</Link>
                </h5>
                <div className="text desc">
                  flavorful, filled with panko bread crumbs, pine nuts, parsley,
                  sun-dried tomatoes.
                </div>
                <div className="price">$39.00</div>
              </div>
            </div>
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box special-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="200ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish1Special} alt="dessertdish1Special" />
                  </Link>{" "}
                  <span className="special-tag">Popular</span>{" "}
                </div>
                <h5>
                  <Link to="/menufirst">Stuffed Mushrooms</Link>
                </h5>
                <div className="text desc">
                  Tomatoes, green bell pepper, pine nuts, parsley, sliced cucumber
                  onion, olives.
                </div>
                <div className="price">$45.00</div>
              </div>
            </div>
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="400ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish2} alt="dessertdish2" />
                  </Link>
                </div>
                <h5>
                  <Link to="/menufirst">Steamed Crab Legs</Link>
                </h5>
                <div className="text desc">
                  Avocados with crab meat, red onion, tomato sauce,crab salad stuffed
                  pepper.
                </div>
                <div className="price">$15.00</div>
              </div>
            </div>
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="600ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish3} alt="dessertdish3" />
                  </Link>
                </div>
                <h5>
                  <Link to="/menufirst">Roasted Salmon</Link>
                </h5>
                <div className="text desc">
                  Vegetables, cheeses, ground meats, tomato sauce, red onion, crab.
                </div>
                <div className="price">$12.00</div>
              </div>
            </div>
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="0ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish4} alt="dessertdish4" />
                  </Link>
                </div>
                <h5>
                  <Link to="/menufirst">Tokusen Wagyu</Link>
                </h5>
                <div className="text desc">
                  Avocados with crab meat, red onion, crab salad red bell pepper...
                </div>
                <div className="price">$39.00</div>
              </div>
            </div>
            
            <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
              <div
                className="inner-box wow fadeInUp"
                data-wow-duration="1500ms"
                data-wow-delay="200ms"
              >
                <div className="image">
                  <Link to="#">
                    <img src={dessertdish5} alt="dessertdish5" />
                  </Link>
                </div>
                <h5>
                  <Link to="/menufirst">Olivas Rellenas</Link>
                </h5>
                <div className="text desc">
                  Tomatoes, green bell pepper, red bell pepper, sliced cucumber onion,
                  olives.
                </div>
                <div className="price">$45.00</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Third;