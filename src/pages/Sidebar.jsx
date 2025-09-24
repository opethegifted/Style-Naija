import React from "react";
import "./Sidebar.css";

import LeftSvg from "../assets/left.svg";
import PenSvg from "../assets/pen.svg";
import PictureSvg from "../assets/picture.svg";

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Toggle button */}
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        <img src={LeftSvg} alt="Toggle sidebar" />
      </button>

      {/* Sidebar content */}
      <div className="sidebar-content">
        <button>
          <img src={PenSvg} alt="Pen" />
        </button>
        <button>
          <img src={PictureSvg} alt="Picture" />
        </button>
      </div>

      {/* T button at bottom */}
      <button className="t-button">T</button>
    </aside>
  );
}
