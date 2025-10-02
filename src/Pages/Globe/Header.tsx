import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import sidebarLogo from "../../assets/images/resource/sidebar-logo.png";
import menu1thumb from "../../assets/images/resource/menu-1-thumb.jpg";
import menu2thumb from "../../assets/images/resource/menu-2-thumb.jpg";
import menu3thumb from "../../assets/images/resource/menu-3-thumb.jpg";
import menu4thumb from "../../assets/images/resource/menu-4-thumb.jpg";
import Hiddennavbar from "./Hiddennavbar";
import Hiddenbar from "./Hiddenbar";

interface HeaderProps {
  toggleHiddenbar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleHiddenbar }) => {
  const location = useLocation();
  const [scrollDirection, setScrollDirection] = useState("down");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isFixed, setIsFixed] = useState(false);
  const [showHiddenNavbar, setShowHiddenNavbar] = useState(false);
  const [showInfoBar, setShowInfoBar] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  const getActiveClass = (path: string) => {
    return location.pathname === path ? "current" : "";
  };

  const getActiveClassForDropdown = (paths: string[]) => {
    return paths.includes(location.pathname) ? "current" : "";
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection("up");
      } else if (currentScrollY < lastScrollY || currentScrollY <= 100) {
        setScrollDirection("down");
      }

      setIsFixed(currentScrollY > 0);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      if (!isMobile() && showHiddenNavbar) {
        setShowHiddenNavbar(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [showHiddenNavbar]);

  const isMobile = () => window.innerWidth <= 768;

  const handleInfoButtonClick = () => {
    if (isMobile()) {
      setShowHiddenNavbar(true);
      setShowInfoBar(false);
    } else {
      setShowInfoBar(true);
      setShowHiddenNavbar(false);
    }
  };

  useEffect(() => {
    if (showInfoBar && showHiddenNavbar) {
      setShowHiddenNavbar(false);
    }
  }, [showInfoBar, showHiddenNavbar]);

  useEffect(() => {
    if (showHiddenNavbar && showInfoBar) {
      setShowInfoBar(false);
    }
  }, [showHiddenNavbar, showInfoBar]);

  return (
    <>
      {isMobile() && showHiddenNavbar && (
        <Hiddennavbar onClose={() => setShowHiddenNavbar(false)} />
      )}
      {!isMobile() && showInfoBar && (
        <Hiddenbar onClose={() => setShowInfoBar(false)} />
      )}

      {isMobile() && showSidebar && (
        <section className="hidden-bar visible-sidebar">
          {/* Hidden Bar Wrapper */}
          <div className="inner-box">
            <div className="cross-icon hidden-bar-closer">
              <button
                type="button"
                onClick={() => setShowSidebar(false)}
                className="far fa-close"
                aria-label="Close sidebar"
              />
            </div>
            <div className="logo-box">
              <Link to="/" title="Restoria - Restaurants HTML Template">
                <img
                  src={sidebarLogo}
                  alt="image"
                  title="Restoria - Restaurants HTML Template"
                />
              </Link>
            </div>

            <div className="side-menu">
              <ul className="navigation clearfix">
                <li className="dropdown">
                  <Link to="/" onClick={() => setShowSidebar(false)}>
                    Home
                    <button
                      type="button"
                      className="btn-expander"
                      aria-label="Expand Home submenu"
                    >
                      <i className="far fa-angle-right" />
                    </button>
                  </Link>
                  <ul style={{ display: "none" }}>
                    <li>
                      <Link to="/">Home One</Link>
                    </li>
                    <li>
                      <Link to="/">Home Two</Link>
                    </li>
                    <li>
                      <Link to="/">Home Three</Link>
                    </li>
                    <li>
                      <Link to="/">Home Four</Link>
                    </li>
                  </ul>
                </li>
                <li className="dropdown">
                  <Link to="/menuone" onClick={() => setShowSidebar(false)}>
                    Menus
                    <button
                      type="button"
                      className="btn-expander"
                      aria-label="Expand Menus submenu"
                    >
                      <i className="far fa-angle-right" />
                    </button>
                  </Link>
                  <ul style={{ display: "none" }}>
                    <li>
                      <Link to="/menuone" onClick={() => setShowSidebar(false)}>Menu List 1</Link>
                    </li>
                    <li>
                      <Link to="/menutwo" onClick={() => setShowSidebar(false)}>Menu List 2</Link>
                    </li>
                    <li>
                      <Link to="/menuthree" onClick={() => setShowSidebar(false)}>Menu List 3</Link>
                    </li>
                    <li>
                      <Link to="/menufour" onClick={() => setShowSidebar(false)}>Menu List 4</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/about" onClick={() => setShowSidebar(false)}>About Us</Link>
                </li>
                <li>
                  <Link to="/ourchef" onClick={() => setShowSidebar(false)}>Our chefs</Link>
                </li>
                <li className="dropdown">
                  <Link to="#">
                    Pages
                    <button
                      type="button"
                      className="btn-expander"
                      aria-label="Expand Pages submenu"
                    >
                      <i className="far fa-angle-right" />
                    </button>
                  </Link>
                  <ul style={{ display: "none" }}>
                    <li>
                      <Link to="/gallery" onClick={() => setShowSidebar(false)}>Photo Gallery</Link>
                    </li>
                    <li>
                      <Link to="/booktable" onClick={() => setShowSidebar(false)}>Reservation 1</Link>
                    </li>
                    <li>
                      <Link to="/booktableoption" onClick={() => setShowSidebar(false)}>Reservation 2</Link>
                    </li>
                    <li>
                      <Link to="#" onClick={() => setShowSidebar(false)}>Dropdown Menu 1</Link>
                    </li>
                    <li>
                      <Link to="#" onClick={() => setShowSidebar(false)}>Dropdown Lorem 2</Link>
                    </li>
                    <li className="dropdown">
                      <Link to="#">
                        Dropdown Menu 3
                        <button
                          type="button"
                          className="btn-expander"
                          aria-label="Expand Dropdown Menu 3 submenu"
                        >
                          <i className="far fa-angle-right" />
                        </button>
                      </Link>
                      <ul style={{ display: "none" }}>
                        <li>
                          <Link to="#" onClick={() => setShowSidebar(false)}>Dropdown Menu level 2</Link>
                        </li>
                        <li>
                          <Link to="#" onClick={() => setShowSidebar(false)}>Dropdown Menu level 2</Link>
                        </li>
                        <li>
                          <Link to="#" onClick={() => setShowSidebar(false)}>Dropdown Menu Level 2</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/contactus" onClick={() => setShowSidebar(false)}>Contact</Link>
                </li>
              </ul>
            </div>
            {/* /.Side-menu */}
          </div>
          {/* / Hidden Bar Wrapper */}
        </section>
      )}
      <header
        className={`main-header${
          isFixed ? " fixed-header" : ""
        } header-${scrollDirection}`}
      >
        <div className="header-top">
          <div className="auto-container">
            <div className="inner clearfix">
              <div className="top-left clearfix">
                <ul className="top-info clearfix">
                  <li>
                    <i className="icon far fa-map-marker-alt" /> Restoria,
                    Arrondissement, Paris 9578
                  </li>
                  <li>
                    <i className="icon far fa-clock" /> Daily : 8.00 am to 10.00
                    pm
                  </li>
                </ul>
              </div>
              <div className="top-right clearfix">
                <ul className="top-info clearfix">
                  <li>
                    <Link to="tel:+11234567890">
                      <i className="icon far fa-phone" /> +1 123 456 7890
                    </Link>
                  </li>
                  <li>
                    <Link to="mailto:booking@restaurant.com">
                      <i className="icon far fa-envelope" />{" "}
                      booking@restaurant.com
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="header-upper">
          <div className="auto-container">
            <div className="main-box clearfix">
              <div className="logo-box">
                <div className="logo">
                  <Link to="/" title="Restoria - Restaurants HTML Template">
                    <img
                      src={logo}
                      alt="logo"
                      title="Restoria - Restaurants HTML Template"
                    />
                  </Link>
                </div>
              </div>
              <div
                className="nav-box clearfix"
                onClick={() => setShowSidebar(true)}
              >
                <div className="nav-outer clearfix">
                  <nav className="main-menu">
                    <ul className="navigation clearfix">
                      <li className={`dropdown ${getActiveClass("/")}`    }>
                        <Link to="/">Home</Link>
                        <ul>
                          <li>
                            <Link to="/">Home One</Link>
                          </li>
                          <li>
                            <Link to="/">Home Two</Link>
                          </li>
                          <li>
                            <Link to="/">Home Three</Link>
                          </li>
                          <li>
                            <Link to="/">Home Four</Link>
                          </li>
                        </ul>
                      </li>
                      <li
                        className={`dropdown has-mega-menu ${getActiveClassForDropdown(
                          ["/menuone", "/menutwo", "/menuthree", "/menufour"]
                        )}`}
                      >
                        <Link to="/menuone">Menus</Link>
                        <ul>
                          <li>
                            <div className="mega-menu">
                              <div className="menu-inner">
                                <div className="auto-container">
                                  <div className="row clearfix">
                                    <div className="menu-block col-lg-3 col-md-6 col-sm-6">
                                      <div className="image">
                                        <Link to="/menuone">
                                          <img
                                            src={menu1thumb}
                                            alt="menu1thumb"
                                          />
                                        </Link>
                                      </div>
                                      <div className="title">
                                        <Link to="/menuone">Menu list 1</Link>
                                      </div>
                                    </div>
                                    <div className="menu-block col-lg-3 col-md-6 col-sm-6">
                                      <div className="image">
                                        <Link to="/menutwo">
                                          <img
                                            src={menu2thumb}
                                            alt="menu2thumb"
                                          />
                                        </Link>
                                      </div>
                                      <div className="title">
                                        <Link to="/menutwo">Menu list 2</Link>
                                      </div>
                                    </div>
                                    <div className="menu-block col-lg-3 col-md-6 col-sm-6">
                                      <div className="image">
                                        <Link to="/menuthree">
                                          <img
                                            src={menu3thumb}
                                            alt="menu3thumb"
                                          />
                                        </Link>
                                      </div>
                                      <div className="title">
                                        <Link to="/menuthree">Menu list 3</Link>
                                      </div>
                                    </div>
                                    <div className="menu-block col-lg-3 col-md-6 col-sm-6">
                                      <div className="image">
                                        <Link to="/menufour">
                                          <img
                                            src={menu4thumb}
                                            alt="menu4thumb"
                                          />
                                        </Link>
                                      </div>
                                      <div className="title">
                                        <Link to="/menufour">Menu list 4</Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                        </ul>
                      </li>
                      <li className={getActiveClass("/about")}>
                        {" "}
                        <Link to="/about">About Us</Link>{" "}
                      </li>
                      <li className={getActiveClass("/ourchef")}>
                        {" "}
                        <Link to="/ourchef">Our chefs</Link>{" "}
                      </li>
                      <li
                        className={`dropdown ${getActiveClassForDropdown([
                          "/gallery",
                          "/booktable",
                          "/booktableoption",
                        ])}`}
                      >
                        <Link to="#">Pages</Link>
                        <ul>
                          <li>
                            <Link to="/gallery">Photo Gallery</Link>
                          </li>
                          <li>
                            <Link to="/booktable">Reservation 1</Link>
                          </li>
                          <li>
                            <Link to="/booktableoption">Reservation 2</Link>
                          </li>
                          <li>
                            <Link to="#">Dropdown Menu 1</Link>
                          </li>
                          <li>
                            <Link to="#">Dropdown Menu 2</Link>
                          </li>
                          <li className="dropdown">
                            <Link to="#">Dropdown Menu 3</Link>
                            <ul>
                              <li>
                                <Link to="#">Dropdown Menu level 2</Link>
                              </li>
                              <li>
                                <Link to="#">Dropdown Menu level 2</Link>
                              </li>
                              <li>
                                <Link to="#">Dropdown Menu Level 2</Link>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li className={getActiveClass("/contact")}>
                        {" "}
                        <Link to="/contactus">Contact</Link>{" "}
                      </li>
                    </ul>
                  </nav>
                </div>
                <div className="links-box clearfix">
                  <div className="link link-btn">
                    <Link
                      to="/booktable"
                      className="theme-btn btn-style-one clearfix"
                    >
                      <span className="btn-wrap">
                        <span className="text-one">book a table</span>
                        <span className="text-two">book a table</span>
                      </span>
                    </Link>
                  </div>
                  <div className="link info-toggler">
                    <button
                      className="info-btn"
                      onClick={handleInfoButtonClick}
                      title={
                        isMobile()
                          ? "Open navigation menu"
                          : "Open information bar"
                      }
                      aria-label={
                        isMobile()
                          ? "Open navigation menu"
                          : "Open information bar"
                      }
                    >
                      <span className="hamburger">
                        <span className="top-bun" />
                        <span className="meat" />
                        <span className="bottom-bun" />
                      </span>
                    </button>
                  </div>
                </div>
                {isMobile() && (
                  <div className="nav-toggler">
                    <button
                      className="hidden-bar-opener"
                      onClick={() => setShowHiddenNavbar(true)}
                      title="Open navigation menu"
                      aria-label="Open navigation menu"
                    >
                      <span className="hamburger">
                        <span className="top-bun" />
                        <span className="meat" />
                        <span className="bottom-bun" />
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;