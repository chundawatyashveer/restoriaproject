import React from 'react';
import { Link } from 'react-router-dom';
import sidebarLogo from '../../assets/images/resource/sidebar-logo.png';

interface HiddennavbarProps {
  onClose?: () => void;
  isMobile?: boolean;
}

const Hiddennavbar: React.FC<HiddennavbarProps> = ({ onClose, isMobile }) => {
  if (!isMobile) return null;
  return (
    <div className="hiddenbar-overlay" onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9998 }}>
      <section
        className={`hidden-bar from-left`}
        onClick={e => e.stopPropagation()}
        aria-modal="true"
        role="dialog"
        style={{ zIndex: 9999 }}
      >
        <div className="inner-box">
          <div className="cross-icon hidden-bar-closer" onClick={onClose} style={{ cursor: 'pointer' }}>
            <span className="far fa-close" />
          </div>
          <div className="logo-box">
            <Link to="/" title="Restoria - Restaurants HTML Template">
              <img
                src={sidebarLogo}
                alt={sidebarLogo}
                title="Restoria - Restaurants HTML Template"
              />
            </Link>
          </div>
          {/* .Side-menu */}
          <div className="side-menu">
            <ul className="navigation clearfix">
              <li className="dropdown">
                <Link to="#">Home</Link>
                <ul>
                  <li><Link to="#">Home One</Link></li>
                  <li><Link to="#">Home Two</Link></li>
                  <li><Link to="#">Home Three</Link></li>
                  <li><Link to="#">Home Four</Link></li>
                </ul>
              </li>
              <li className="dropdown">
                <Link to="/menuone">Menus</Link>
                <ul>
                  <li><Link to="/menuone">Menu List 1</Link></li>
                  <li><Link to="/menutwo">Menu List 2</Link></li>
                  <li><Link to="/menuthree">Menu List 3</Link></li>
                  <li><Link to="/menufour">Menu List 4</Link></li>
                </ul>
              </li>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/chef">Our chefs</Link></li>
              <li className="dropdown">
                <Link to="#">Pages</Link>
                <ul>
                  <li><Link to="/gallery">Photo Gallery</Link></li>
                  <li><Link to="/booktable">Reservation 1</Link></li>
                  <li><Link to="/booktableoption">Reservation 2</Link></li>
                  <li><Link to="#">Dropdown Menu 1</Link></li>
                  <li><Link to="#">Dropdown Lorem 2</Link></li>
                  <li className="dropdown">
                    <Link to="#">Dropdown Menu 3</Link>
                    <ul>
                      <li><Link to="#">Dropdown Menu level 2</Link></li>
                      <li><Link to="#">Dropdown Menu level 2</Link></li>
                      <li><Link to="#">Dropdown Menu Level 2</Link></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          {/* /.Side-menu */}
        </div>
      </section>
    </div>
  );
};

export default Hiddennavbar;
