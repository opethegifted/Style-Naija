import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/style naija logo.png";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="nav-left">
          <img src={Logo} alt="Style Naija Logo" className="nav-logo" />
        </div>

        {/* Center links */}
        <nav className="nav-center">
          <ul className="nav-links">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/style-naija-ai" className="nav-link">Style Naija AI</Link></li>
            <li><Link to="/chatbox" className="nav-link">Chatbox</Link></li>
            <li><Link to="/find-tailor" className="nav-link">Find Tailor</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/blog" className="nav-link">Blog</Link></li>
          </ul>
        </nav>

        {/* Right actions */}
        <div className="nav-right">
          <button className="nav-login">Login</button>
          <button className="nav-signup">Sign Up</button>
          <div className="nav-language">
  <span>English</span>
  <span className="arrow"></span>
</div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
