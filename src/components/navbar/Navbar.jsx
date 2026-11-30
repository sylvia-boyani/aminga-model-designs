import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const headerRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (menu) => {
    setOpenDropdown((current) => (current === menu ? null : menu));
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    closeMenus();
  }, [location.pathname, location.hash]);

  const isHome = location.pathname === "/";

  return (
    <header
      ref={headerRef}
      className={isHome ? "site-header home-header" : "site-header page-header"}
    >
      <div className="navbar-container">
        {/* LOGO */}
        <div className="navbar-logo">
          <Link to="/" onClick={closeMenus}>
            <span className="logo-main">AMINGA</span>
            <span className="logo-sub">STUDIOS</span>
          </Link>
        </div>

        {/* NAVIGATION */}
        <nav className="navigation">
          <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>
            <li>
              <Link
                to="/"
                className={isHome && !location.hash ? "active" : ""}
                onClick={closeMenus}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className={location.pathname === "/about" ? "active" : ""}
                onClick={closeMenus}
              >
                About
              </Link>
            </li>

            {/* OUR MODELS */}
            <li
              className={`nav-dropdown ${openDropdown === "models" ? "open" : ""}`}
            >
              <button
                type="button"
                className="dropdown-trigger"
                onClick={() => toggleDropdown("models")}
                aria-expanded={openDropdown === "models"}
              >
                Our Models <span className="dropdown-arrow">⌄</span>
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link to="/gallery" onClick={closeMenus}>
                    Selected Models
                  </Link>
                </li>
                <li>
                  <Link to="/#contact" onClick={closeMenus}>
                    Discuss a Model
                  </Link>
                </li>
              </ul>
            </li>

            {/* CRAFTSMANSHIP */}
            <li>
              <Link to="/#craftsmanship" onClick={closeMenus}>
                Craftsmanship
              </Link>
            </li>

            {/* PROCESS */}
            <li>
              <Link to="/#process" onClick={closeMenus}>
                Our Process
              </Link>
            </li>
          </ul>
        </nav>

        {/* CONTACT BUTTON */}
        <Link to="/#contact" className="header-contact" onClick={closeMenus}>
          Get in Touch <span>↗</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;