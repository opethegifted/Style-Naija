import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import signupImg from "../assets/signinimage.jpg";
import "./Auth.css";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-layout">
      {/* Left image */}
      <div className="auth-side">
        <img src={signupImg} alt="Signup" />
      </div>

      {/* Right form */}
      <div className="auth-content">
        <div className="auth-box">
          <h2 className="brand-title">Welcome to Style Naija</h2>

          {/* Tabs with routing */}
          <div className="auth-tabs">
            <NavLink to="/login" className={({ isActive }) => isActive ? "tab active" : "tab"}>
              Login
            </NavLink>
            <NavLink to="/signup" className={({ isActive }) => isActive ? "tab active" : "tab"}>
              Register
            </NavLink>
          </div>

          <p className="tagline">Redefining Fashion. Type it, Say it, Slay it.</p>

          {/* Form */}
          <form>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your Full Name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your Email Address" required />

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your Password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                👁️
              </button>
            </div>

            {/* Submit */}
            <button type="submit" className="primary-btn">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}
