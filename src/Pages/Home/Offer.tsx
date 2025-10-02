import React from 'react';
import { Link } from 'react-router-dom';
import menuTitleBadge from '../../assets/images/resource/menu-title-badge.svg';
import cat1 from '../../assets/images/resource/cat-1.jpg';
import cat2 from '../../assets/images/resource/cat-2.jpg';
import cat3 from '../../assets/images/resource/cat-3.jpg';

const Offer = () => {
  return (
    <section className="we-offer-section section-kt">
    {/* background text */}
    <div className="bg-text">our menu </div>
    <div className="auto-container">
      <div className="title-box centered">
        <div className="title-badge">
          {" "}
          <img
              src={menuTitleBadge}
            alt={menuTitleBadge}
            title={menuTitleBadge}
          />{" "}
        </div>
        <h2>Delicious Selections</h2>
      </div>
      <div className="row justify-content-center clearfix">
        {/*Block*/}
        <div className="offer-block col-xl-4 col-lg-4 col-md-6 col-sm-12">
          <div
            className="inner-box wow fadeInUp"
            data-wow-duration="1500ms"
            data-wow-delay="0ms"
          >
            <div className="image">
              <Link to="/menuone">
                <img src={cat1} alt={cat1} />
              </Link>
            </div>
            <h4>
              <Link to="/menuone">Appetizers</Link>
            </h4>
            <div className="des">
              Small bites, big flavors — the perfect beginning to your dining
              experience{" "}
            </div>
            <div className="more-link">
              <Link to="/menuone">view menu</Link>
            </div>
          </div>
        </div>
        {/*Block*/}
        <div className="offer-block col-xl-4 col-lg-4 col-md-6 col-sm-12">
          <div
            className="inner-box wow fadeInUp"
            data-wow-duration="1500ms"
            data-wow-delay="300ms"
          >
            <div className="image">
              <Link to="/menutwo">
                <img src={cat2} alt={cat2} />
              </Link>
            </div>
            <h4>
              <Link to="/menutwo">Main Dishes</Link>
            </h4>
            <div className="des">
              Bold flavors and masterful creations for a truly unforgettable main
              course{" "}
            </div>
            <div className="more-link">
              <Link to="/menutwo">view menu</Link>
            </div>
          </div>
        </div>
        {/*Block*/}
        <div className="offer-block col-xl-4 col-lg-4 col-md-6 col-sm-12">
          <div
            className="inner-box wow fadeInUp"
            data-wow-duration="1500ms"
            data-wow-delay="600ms"
          >
            <div className="image">
              <Link to="/menuthree">
                <img src={cat3} alt={cat3} />
              </Link>
            </div>
            <h4>
              <Link to="/menuthree">Desserts</Link>
            </h4>
            <div className="des">
              End your meal on a sweet note with irresistible dessert creations{" "}
            </div>
            <div className="more-link">
              <Link to="/menuthree">view menu</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  

  );
};

export default Offer;
