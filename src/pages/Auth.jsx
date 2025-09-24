import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import loginImg from "../assets/loginimage.jpg";
import signupImg from "../assets/signinimage.jpg";
import "./Auth.css";

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialTab = location.pathname.includes("signup") ? "signup" : "login";
  const [tab, setTab] = useState(initialTab);

  // password visibility state
  const [loginVisible, setLoginVisible] = useState(false);
  const [signupVisible, setSignupVisible] = useState(false);

  useEffect(() => {
    setTab(location.pathname.includes("signup") ? "signup" : "login");
  }, [location.pathname]);

  const switchTab = (t) => {
    if (t === tab) return;
    setTab(t);
    navigate(t === "signup" ? "/signup" : "/login", { replace: false });
  };

  return (
    <div className="auth-layout">
      <div className="auth-side">
        <img src={tab === "signup" ? signupImg : loginImg} alt="auth visual" />
      </div>

      <div className="auth-content">
        <div className="auth-box" aria-live="polite">
          <h2 className="brand-title">Welcome to Style Naija</h2>

          <div className="auth-tabs" data-active={tab}>
            <div className="slider" aria-hidden="true" />
            <button
              type="button"
              className={`tab ${tab === "login" ? "is-active" : ""}`}
              onClick={() => switchTab("login")}
              aria-pressed={tab === "login"}
            >
              Login
            </button>

            <button
              type="button"
              className={`tab ${tab === "signup" ? "is-active" : ""}`}
              onClick={() => switchTab("signup")}
              aria-pressed={tab === "signup"}
            >
              Register
            </button>
          </div>

          <p className="tagline">Redefining Fashion. Type it, Say it, Slay it.</p>

          <div className="forms-wrap">
            {/* LOGIN PANEL */}
            <div
              className={`form-panel login-panel ${
                tab === "login" ? "active" : "inactive"
              }`}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate("/"); // ✅ go to homepage after login
                }}
                className="auth-form"
              >
                <label htmlFor="loginEmail">
                  Email Address
                  <input
                    id="loginEmail"
                    name="loginEmail"
                    type="email"
                    placeholder="Enter your Email Address"
                    autoComplete="email"
                    required
                    aria-label="Login email"
                  />
                </label>

                <div className="password-field">
                  <label htmlFor="loginPassword">Password</label>
                  <div className="input-wrapper">
                    <input
                      id="loginPassword"
                      name="loginPassword"
                      type={loginVisible ? "text" : "password"}
                      placeholder="Enter your Password"
                      autoComplete="current-password"
                      required
                      aria-label="Login password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setLoginVisible((v) => !v)}
                      aria-pressed={loginVisible}
                      aria-label={loginVisible ? "Hide password" : "Show password"}
                      title={loginVisible ? "Hide password" : "Show password"}
                    >
                      {loginVisible ? <MdVisibility /> : <MdVisibilityOff />}
                    </button>
                  </div>
                </div>

                <div className="form-options">
                  <label className="remember">
                    <input type="checkbox" name="remember" />
                    Remember me
                  </label>

                  <a
                    className="forgot"
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="action-row">
                  <button className="primary-btn" type="submit">
                    Login
                  </button>
                </div>
              </form>
            </div>

            {/* SIGNUP PANEL */}
            <div
              className={`form-panel signup-panel ${
                tab === "signup" ? "active" : "inactive"
              }`}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate("/"); // ✅ go to homepage after register
                }}
                className="auth-form"
              >
                <label htmlFor="fullName">
                  Full Name
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your Full Name"
                    autoComplete="name"
                    required
                    aria-label="Full name"
                  />
                </label>

                <label htmlFor="signupEmail">
                  Email Address
                  <input
                    id="signupEmail"
                    name="signupEmail"
                    type="email"
                    placeholder="Enter your Email Address"
                    autoComplete="email"
                    required
                    aria-label="Signup email"
                  />
                </label>

                <div className="password-field">
                  <label htmlFor="signupPassword">Password</label>
                  <div className="input-wrapper">
                    <input
                      id="signupPassword"
                      name="signupPassword"
                      type={signupVisible ? "text" : "password"}
                      placeholder="Enter your Password"
                      autoComplete="new-password"
                      required
                      aria-label="Signup password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setSignupVisible((v) => !v)}
                      aria-pressed={signupVisible}
                      aria-label={signupVisible ? "Hide password" : "Show password"}
                      title={signupVisible ? "Hide password" : "Show password"}
                    >
                      {signupVisible ? <MdVisibility /> : <MdVisibilityOff />}
                    </button>
                  </div>
                </div>

                <div className="action-row">
                  <button className="primary-btn" type="submit">
                    Create account
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
