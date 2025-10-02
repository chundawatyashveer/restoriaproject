import React from 'react';
import { Link } from 'react-router-dom';
import dish1 from '../../assets/images/resource/dish1.png';
import dish2 from '../../assets/images/resource/dish2.png';
import dish3 from '../../assets/images/resource/dish3.png';
import dish1Special from '../../assets/images/resource/dish1-special.png';
import dish4 from '../../assets/images/resource/dish4.png';
import dish5 from '../../assets/images/resource/dish5.png';


const First = () => {
  return (
    <section className="special-offer-two section-kt">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>Starter</span>
          </div>
          <h2>Appetizers</h2>
        </div>

        <div className="row clearfix">
          {/* Item 1 */}
          <div className="offer-block-three col-xl-4 col-lg-4 col-md-6 col-sm-6 col-xs-12">
            <div className="inner-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="0ms">
              <div className="image">
                <Link to="/menuone">
                  <img src={dish1} alt={dish1} />
                </Link>
              </div>
              <h5><Link to="/menuone">Greek Salad</Link></h5>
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
                  <img src={dish1Special} alt={dish1Special} />
                </Link>
                <span className="special-tag">Popular</span>
              </div>
              <h5><Link to="/menuone">Tokusen Wagyu</Link></h5>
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
                  <img src={dish2} alt={dish2} />
                </Link>
              </div>
              <h5><Link to="/menuone">Butternut Pumpkin</Link></h5>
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
                  <img src={dish3} alt={dish3} />
                </Link>
              </div>
              <h5><Link to="/menuone">Opu Fish</Link></h5>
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
                  <img src={dish4} alt={dish4} />
                </Link>
              </div>
              <h5><Link to="/menuone">Greek Salad</Link></h5>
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
                  <img src={dish5} alt= {dish5}/>
                </Link>
              </div>
              <h5><Link to="/menuone">Tokusen Wagyu</Link></h5>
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

export default First;
