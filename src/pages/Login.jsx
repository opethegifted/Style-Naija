import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import loginImg from "../assets/loginimage.jpg";
import "./Auth.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-layout">
      {/* Left image */}
      <div className="auth-side">
        <img src={loginImg} alt="Login" />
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

            {/* Options */}
            <div className="form-options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#">Forgot Password ?</a>
            </div>

            {/* Submit */}
            <button type="submit" className="primary-btn">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
