import React, { useState, useEffect } from 'react';
import './NavBar.css';
import underline from '../../assets/nav_underline.svg';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import BrandLogo from '../BrandLogo';
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';

function NavBar({ theme = 'dark', toggleTheme }) {
  const [menu, setMenu] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 960 : false
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 960;
      setIsMobile(mobile);
      if (!mobile && isMenuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleNavClick = (section) => {
    setMenu(section);
    closeMenu();
  };

  const isLight = theme === 'light';
  const themeLabel = isLight ? 'Switch to Dark mode' : 'Switch to Light mode';

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="navbar-container container">
        <AnchorLink href="#home" className="logo-link" onClick={() => handleNavClick("home")}>
          <BrandLogo className="nav-logo" idSuffix="navbar" />
        </AnchorLink>

        {/* Mobile controls: Theme switcher + Menu trigger */}
        <div className="nav-mob-actions">
          <button
            type="button"
            className="theme-toggle-btn theme-toggle-mob"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {isLight ? <FaMoon className="theme-icon moon" /> : <FaSun className="theme-icon sun" />}
          </button>

          <button
            type="button"
            className="nav-mob-open"
            onClick={openMenu}
            aria-label="Open Navigation Menu"
            aria-expanded={isMenuOpen}
          >
            <FaBars />
          </button>
        </div>

        {/* Backdrop for mobile */}
        <div
          className={`nav-overlay ${isMenuOpen ? 'active' : ''}`}
          onClick={closeMenu}
          aria-hidden={!isMenuOpen}
        />

        {/* Navigation Links */}
        <nav
          className={`nav-menu ${isMenuOpen ? 'open' : ''}`}
          aria-label="Main Navigation"
          aria-hidden={isMobile && !isMenuOpen ? true : undefined}
        >
          <div className="nav-mob-header">
            <AnchorLink href="#home" className="nav-mob-logo-link" onClick={() => handleNavClick("home")}>
              <BrandLogo className="nav-mob-logo" idSuffix="drawer" />
            </AnchorLink>
            <button
              type="button"
              className="nav-mob-close"
              onClick={closeMenu}
              aria-label="Close Navigation Menu"
            >
              <FaTimes />
            </button>
          </div>

          <ul className="nav-links">
            <li className={menu === "home" ? "active" : ""}>
              <AnchorLink
                href="#home"
                className="anchor-link"
                onClick={() => handleNavClick("home")}
              >
                <span>Home</span>
                {menu === "home" && <img src={underline} alt="" className="nav-underline" />}
              </AnchorLink>
            </li>

            <li className={menu === "about" ? "active" : ""}>
              <AnchorLink
                href="#about"
                offset={80}
                className="anchor-link"
                onClick={() => handleNavClick("about")}
              >
                <span>About Me</span>
                {menu === "about" && <img src={underline} alt="" className="nav-underline" />}
              </AnchorLink>
            </li>

            <li className={menu === "services" ? "active" : ""}>
              <AnchorLink
                href="#services"
                offset={80}
                className="anchor-link"
                onClick={() => handleNavClick("services")}
              >
                <span>Services</span>
                {menu === "services" && <img src={underline} alt="" className="nav-underline" />}
              </AnchorLink>
            </li>

            <li className={menu === "portfolio" ? "active" : ""}>
              <AnchorLink
                href="#work"
                offset={80}
                className="anchor-link"
                onClick={() => handleNavClick("portfolio")}
              >
                <span>Portfolio</span>
                {menu === "portfolio" && <img src={underline} alt="" className="nav-underline" />}
              </AnchorLink>
            </li>

            <li className={menu === "contact" ? "active" : ""}>
              <AnchorLink
                href="#contact"
                offset={80}
                className="anchor-link"
                onClick={() => handleNavClick("contact")}
              >
                <span>Contact</span>
                {menu === "contact" && <img src={underline} alt="" className="nav-underline" />}
              </AnchorLink>
            </li>
          </ul>

          <div className="nav-mob-footer">
            <button
              type="button"
              className="nav-mob-theme-btn"
              onClick={toggleTheme}
            >
              {isLight ? (
                <>
                  <FaMoon className="theme-icon moon" />
                  <span>Switch to Dark Mode</span>
                </>
              ) : (
                <>
                  <FaSun className="theme-icon sun" />
                  <span>Switch to Light Mode</span>
                </>
              )}
            </button>

            <AnchorLink
              href="#contact"
              offset={80}
              className="nav-mob-connect-btn"
              onClick={() => handleNavClick("contact")}
            >
              Connect with me
            </AnchorLink>
          </div>
        </nav>

        {/* Desktop Theme Toggle + CTA Button */}
        <div className="nav-connect-wrapper">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {isLight ? <FaMoon className="theme-icon moon" /> : <FaSun className="theme-icon sun" />}
            <span className="theme-toggle-label">{isLight ? 'Dark' : 'Light'}</span>
          </button>

          <AnchorLink href="#contact" offset={80} className="nav-connect-btn">
            <span>Connect with me</span>
          </AnchorLink>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
