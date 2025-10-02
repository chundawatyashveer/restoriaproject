import React from 'react';
import { Link } from 'react-router-dom';
import maindish1 from '../../assets/images/resource/maindish1.png';
import maindish1Special from '../../assets/images/resource/maindish1-special.png';
import maindish2 from '../../assets/images/resource/maindish2.png';
import maindish3 from '../../assets/images/resource/maindish3.png';
import maindish4 from '../../assets/images/resource/maindish4.png';
import maindish5 from '../../assets/images/resource/maindish5.png';

const Second = () => {
  return (
    <section className="special-offer-two main-dish section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>lunch-dinner</span>
          </div>
          <h2>Main Dishes</h2>
        </div>

        <div className="row clearfix">
          {/* Item 1 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="0ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish1} alt={maindish1} />
                </Link>
              </div>
              <h5><Link to="/menuone">Roasted Salmon</Link></h5>
              <div className="text desc">
                Flavorful, filled with panko bread crumbs, pine nuts, parsley, sun-dried tomatoes.
              </div>
              <div className="price">$39.00</div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box special-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="200ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish1Special} alt={maindish1Special} />
                </Link>
                <span className="special-tag">Popular</span>
              </div>
              <h5><Link to="/menuone">Stuffed Mushrooms</Link></h5>
              <div className="text desc">
                Tomatoes, green bell pepper, pine nuts, parsley, sliced cucumber, onion, olives.
              </div>
              <div className="price">$45.00</div>
            </div>
          </div>

          {/* Item 3 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="400ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish2} alt={maindish2} />
                </Link>
              </div>
              <h5><Link to="/menuone">Steamed Crab Legs</Link></h5>
              <div className="text desc">
                Avocados with crab meat, red onion, tomato sauce, crab salad stuffed pepper.
              </div>
              <div className="price">$15.00</div>
            </div>
          </div>

          {/* Item 4 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="600ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish3} alt={maindish3} />
                </Link>
              </div>
              <h5><Link to="/menuone">Roasted Salmon</Link></h5>
              <div className="text desc">
                Vegetables, cheeses, ground meats, tomato sauce, red onion, crab.
              </div>
              <div className="price">$12.00</div>
            </div>
          </div>

          {/* Item 5 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="0ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish4} alt={maindish4} />
                </Link>
              </div>
              <h5><Link to="/menuone">Tokusen Wagyu</Link></h5>
              <div className="text desc">
                Avocados with crab meat, red onion, crab salad, red bell pepper...
              </div>
              <div className="price">$39.00</div>
            </div>
          </div>

          {/* Item 6 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="200ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={maindish5} alt={maindish5} />
                </Link>
              </div>
              <h5><Link to="/menuone">Olivas Rellenas</Link></h5>
              <div className="text desc">
                Tomatoes, green bell pepper, red bell pepper, sliced cucumber, onion, olives.
              </div>
              <div className="price">$45.00</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Second;
