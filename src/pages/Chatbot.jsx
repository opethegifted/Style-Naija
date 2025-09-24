import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";   
import "./ChatBox.css";

/* Import SVG assets */
import leftIcon from "../assets/left.svg";
import penIcon from "../assets/pen.svg";
import imageIcon from "../assets/picture.svg";
import micIcon from "../assets/microphone.svg";
import sendIcon from "../assets/send.svg";

const CLOSED_WIDTH = 82;
const OPEN_WIDTH = 280;
const DESKTOP_BREAKPOINT = 1100;

const Chatbox = () => {
  const [inputValue, setInputValue] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= DESKTOP_BREAKPOINT : true
  );
  const panelRef = useRef(null);
  const navigate = useNavigate();   // hook for navigation

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;
    const first = panelRef.current?.querySelector("button, a, input");
    first?.focus();
  }, [sidebarOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);
    const apply = (ev) => setIsDesktop(ev.matches ?? mq.matches);
    setIsDesktop(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener("change", apply);
    } else {
      mq.addListener(apply);
      return () => mq.removeListener(apply);
    }
  }, []);

  const recentInputs = [
    "Red fluffy dress",
    "Green dinner suit",
    "Flared trouser",
    "Red shirt",
    "White ball dress",
    "Orange iro and buba",
    "Gold lace",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      console.log("Submitted:", inputValue);
      setInputValue("");
    }
  };

  const mainAreaStyle = isDesktop
    ? { marginLeft: `${sidebarOpen ? OPEN_WIDTH : CLOSED_WIDTH}px`, transition: "margin-left 240ms cubic-bezier(.2,.9,.2,1)" }
    : { marginLeft: 0 };

  return (
    <div className={`chatbox-page ${sidebarOpen ? "sidebar-open" : ""}`}>
      {/* LEFT PANEL */}
      <aside
        ref={panelRef}
        className={`left-panel ${sidebarOpen ? "open" : "closed"}`}
        aria-hidden={!sidebarOpen}
        aria-expanded={sidebarOpen}
      >
        <div className="panel-header">
          {sidebarOpen ? (
            <button
              className="panel-close-btn"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <img className="hamburger-icon" src={leftIcon} alt="close" />
              <span className="panel-title">Close Sidebar</span>
            </button>
          ) : (
            <div style={{ height: "100%", width: "100%" }} aria-hidden />
          )}
        </div>

        <div className="panel-content" aria-hidden={!sidebarOpen}>
          <div className="panel-group">
            <nav className="panel-nav" role="navigation" aria-label="Sidebar menu">
              <button
                className="panel-nav-item nav-toggle"
                type="button"
                title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                onClick={() => setSidebarOpen((s) => !s)}
                aria-pressed={sidebarOpen}
              >
                <span className="icon-wrap">
                  <img src={leftIcon} alt="toggle" />
                </span>
                {sidebarOpen && <span className="nav-label">Back</span>}
              </button>

              <button className="panel-nav-item" type="button" title="New Style">
                <span className="icon-wrap">
                  <img src={penIcon} alt="new style" />
                </span>
                <span className="nav-label">New Style</span>
              </button>

              {/* NAVIGATES TO LIBRARY */}
              <button
                className="panel-nav-item"
                type="button"
                title="Your Designs"
                onClick={() => navigate("/library")}
              >
                <span className="icon-wrap">
                  <img src={imageIcon} alt="your designs" />
                </span>
                <span className="nav-label">Your Designs</span>
              </button>
            </nav>
          </div>

          <div className="panel-recent-wrapper">
            <h4 className="panel-recent-title">Recent inputs</h4>
            <ul className="panel-recent-list">
              {recentInputs.map((r, i) => (
                <li key={i} className="recent-item">{r}</li>
              ))}
            </ul>
          </div>

          <div className="panel-footer">
            <div className="avatar">T</div>
          </div>
        </div>
      </aside>

      {!isDesktop && sidebarOpen && (
        <div className="panel-overlay" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      {!sidebarOpen && (
        <button className="t-button" aria-label="Tailor" onClick={() => setSidebarOpen(true)}>
          T
        </button>
      )}

      <main className="main-area" role="main" style={mainAreaStyle}>
        <h1 className="main-title">Design what's on your mind?</h1>
      </main>

      <form className="spec-textbox" role="search" aria-label="Design input" onSubmit={handleSubmit}>
        <button className="txt-plus" aria-label="add" type="button">＋</button>

        <div className="txt-input-wrap">
          <input
            className="txt-input"
            type="text"
            placeholder="Type it, say it, slay it"
            aria-label="design input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>

        <div className="txt-actions">
          <button className="txt-icon btn-mic" aria-label="voice" type="button">
            <img src={micIcon} alt="Mic" />
          </button>

          <button className="txt-icon btn-send" aria-label="send" type="submit">
            <img src={sendIcon} alt="Send" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chatbox;

