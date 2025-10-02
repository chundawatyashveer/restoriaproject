import React from 'react'
import { Link } from 'react-router-dom'
import menusDesert from '../../assets/images/resource/menus-desert.jpg'

const Third = () => {
  return (
    <div>
      <section className="menu-one alternate section-kt">
  <div className="auto-container">
    <div className="row clearfix">
      <div className="image-col col-lg-6 col-md-12 col-sm-12">
        <div className="inner">
          <div className="vertical-title"> Desserts</div>
          <div className="image">
            <img src={menusDesert} alt="menusDesert" />
          </div>
        </div>
      </div>
      <div className="menu-col col-lg-6 col-md-12 col-sm-12">
        <div className="inner">
          <div className="title-box">
            <h4>Desserts</h4>
          </div>
          
          <div className="dish-block">
            <div className="inner-box">
              <div className="title clearfix">
                <div className="ttl clearfix">
                  <h6>
                    <Link to="#">
                      Chocolate mousse <span className="s-info">New</span>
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
                    <Link to="#">Pavlova </Link>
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
                    <Link to="#">Apple crumble </Link>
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
                    <Link to="#">Crème BrUlEe </Link>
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
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

export default Third