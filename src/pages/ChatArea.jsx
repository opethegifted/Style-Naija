import React from "react";
import "./ChatArea.css";

import MicSvg from "../assets/microphone.svg";
import SendSvg from "../assets/send.svg";

export default function ChatArea() {
  return (
    <main className="chat-area">
      <h1 className="main-title">Design what’s on your mind?</h1>

      <div className="spec-textbox">
        <button className="txt-plus">＋</button>

        <div className="txt-input-wrap">
          <input
            className="txt-input"
            type="text"
            placeholder="Type it, say it, slay it"
          />
        </div>

        <div className="txt-actions">
          <button className="txt-icon">
            <img src={MicSvg} alt="Mic" />
          </button>
          <button className="txt-icon">
            <img src={SendSvg} alt="Send" />
          </button>
        </div>
      </div>
    </main>
  );
}
