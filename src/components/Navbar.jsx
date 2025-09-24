import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/style naija logo.png";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const dropdownRef = useRef(null);

  const languages = ["English", "Pidgin", "Yoruba", "Igbo", "Hausa"];

  const toggleLanguages = () => setIsOpen(!isOpen);

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar" ref={dropdownRef}>
      <div className="navbar-container">

        {/* Logo */}
        <div className="nav-left">
          <img src={Logo} alt="Style Naija Logo" className="nav-logo" />
        </div>

        {/* Center links */}
        <nav className="nav-center">
          <ul className="nav-links">
            <li><NavLink to="/" className="nav-link">Home</NavLink></li>
            <li><NavLink to="/style-naija-ai" className="nav-link">Style Naija AI</NavLink></li>
            <li><NavLink to="/chatbox" className="nav-link">Chatbox</NavLink></li>
            <li><NavLink to="/find-tailor" className="nav-link">Find Tailor</NavLink></li>
            <li><NavLink to="/about" className="nav-link">About</NavLink></li>
            <li><NavLink to="/blog" className="nav-link">Blog</NavLink></li>
          </ul>
        </nav>

        {/* Right actions */}
        <div className="nav-right">
          <NavLink 
            to="/login" 
            className={({ isActive }) => isActive ? "nav-login active" : "nav-login"}
          >
            Login
          </NavLink>

          <NavLink 
            to="/signup" 
            className={({ isActive }) => isActive ? "nav-signup active" : "nav-signup"}
          >
            Sign Up
          </NavLink>

          {/* Language Toggle */}
          <div className="nav-language" onClick={toggleLanguages}>
            <span>{language}</span>
            <span className={`arrow ${isOpen ? "open" : ""}`}>&#x25BC;</span>
          </div>
        </div>
      </div>

      {/* Full width language options */}
      {isOpen && (
        <div className="language-bar">
          <h4>Language Options</h4>
          <div className="options-list">
            {languages.map((lang) => (
              <label key={lang} className="option">
                <input
                  type="radio"
                  name="language"
                  value={lang}
                  checked={language === lang}
                  onChange={() => selectLanguage(lang)}
                />
                {lang}
              </label>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
