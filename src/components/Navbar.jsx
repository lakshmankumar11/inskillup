import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaBars,
  FaTimes
} from "react-icons/fa";
import logo from "../assets/logo.png";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* 🌐 Top Header Section */}
      <div className="top-header">
        <div className="top-header-container">
          <div className="top-header-left">
            <FaPhone />
            <span style={{ paddingRight: "15px" }}> +91 77994 99445</span>
            <FaEnvelope />
            <span> inskillupofficial@gmail.com</span>
          </div>
          <div className="top-header-right">
            <a href="https://www.facebook.com/profile.php?id=61583119861979" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://x.com/inskillup" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/inskillup_official?igsh=ajgwaWptdnNzYjE4" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* 🧭 Main Navigation */}
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="navbar-logo">
            <img src={logo} alt="Inskill-Up Logo" className="logo-img" />
            <Link to="/" onClick={closeMenu} className="home-link">
              <span>Inskill-Up</span>
            </Link>
          </h1>

          {/* Hamburger Icon */}
          <div className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>

          {/* Nav Links */}
          <ul className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
            {[
              { path: "/", label: "Home" },
              { path: "/digital-marketing", label: "Business" },
              { path: "/courses", label: "Courses" },
              { path: "/JobPortal", label: "Career" },
              { path: "/about", label: "About" }
            ].map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar-link ${
                    location.pathname === link.path ? "active" : ""
                  }`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
