import React, { useState } from "react";
import "./Library.css";

/* SVG assets */
import LeftSvg from "../assets/left.svg";
import PenSvg from "../assets/pen.svg";
import PictureSvg from "../assets/picture.svg";
import MicSvg from "../assets/microphone.svg";
import SendSvg from "../assets/send.svg";

/* Images */
import Img1 from "../assets/1.jpg";
import Img2 from "../assets/2.jpg";
import Img3 from "../assets/3.jpg";
import Img4 from "../assets/4.jpg";
import Img5 from "../assets/5.jpg";
import Img6 from "../assets/6.jpg";
import Img7 from "../assets/7.jpg";
import Img8 from "../assets/8.jpg";
import Img9 from "../assets/9.jpg";
import Img10 from "../assets/10.jpg";
import Img11 from "../assets/11.jpg";
import Img12 from "../assets/12.jpg";
import Img13 from "../assets/13.jpg";
import Img14 from "../assets/14.jpg";
import Img15 from "../assets/15.jpg";
import Img16 from "../assets/16.jpg";
import Img17 from "../assets/17.jpg";
import Img18 from "../assets/18.jpg";
import Img19 from "../assets/19.jpg";
import Img20 from "../assets/20.jpg";

const CLOSED_WIDTH = 82;
const OPEN_WIDTH = 272;

export default function Library() {
  const [open, setOpen] = useState(false); // collapsed by default (change to true if you want open)
  const [query, setQuery] = useState("");

  const recentInputs = [
    "Red fluffy dress",
    "Green dinner suit",
    "Flared trouser",
    "Red shirt",
    "White ball dress",
    "Orange iro and buba",
    "Gold lace",
  ];

  const images = [
    Img1, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9, Img10,
    Img11, Img12, Img13, Img14, Img15, Img16, Img17, Img18, Img19, Img20
  ];

  return (
    <div className={`lib-root ${open ? "rail-open" : "rail-collapsed"}`}>
      <aside
        className={`lib-rail ${open ? "open" : "collapsed"}`}
        style={{ width: open ? OPEN_WIDTH : CLOSED_WIDTH }}
      >
        {/* COLLAPSED: narrow column of icons placed under the header */}
        {!open && (
          <div className="rail-icons collapsed-icons">
            <button
              className="icon-btn"
              onClick={() => setOpen(true)}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <img src={LeftSvg} alt="open" />
            </button>

            <button className="icon-btn" aria-label="New style" title="New style">
              <img src={PenSvg} alt="new style" />
            </button>

            <button className="icon-btn" aria-label="Your designs" title="Your designs">
              <img src={PictureSvg} alt="your designs" />
            </button>
          </div>
        )}

        {/* OPEN: only Close Sidebar pill, New Style, Your Designs */}
        {open && (
          <div className="rail-content">
            <div className="rail-icons-area">
              <button
                className="close-pill"
                onClick={() => setOpen(false)}
                aria-label="Close sidebar"
                title="Close sidebar"
              >
                <img src={LeftSvg} alt="close" />
                <span>Close Sidebar</span>
              </button>

              <div className="icon-block">
                <button
                  className="action-row"
                  aria-label="New Style"
                  title="New Style"
                >
                  <img src={PenSvg} alt="new style" />
                  <span>New Style</span>
                </button>

                <button
                  className="action-row"
                  aria-label="Your Designs"
                  title="Your Designs"
                >
                  <img src={PictureSvg} alt="your designs" />
                  <span>Your Designs</span>
                </button>
              </div>
            </div>

            <div className="rail-divider" />

            <div className="rail-recent">
              <h4>Recent inputs</h4>
              <ul>
                {recentInputs.map((r, i) => (
                  <li key={i} className="recent-item">{r}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </aside>

      <main className="lib-main">
        <header
          className="lib-header"
          style={{
            left: `${open ? OPEN_WIDTH : CLOSED_WIDTH}px`,
            width: `calc(100% - ${open ? OPEN_WIDTH : CLOSED_WIDTH}px)`
          }}
        >
          <div className="lib-header-title">Library</div>
        </header>

        <section className="gallery">
          {images.map((src, i) => (
            <figure key={i} className="gallery-item">
              <img src={src} alt={`style-${i}`} />
            </figure>
          ))}
        </section>
      </main>

      <form
        className="lib-input"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery("");
        }}
      >
        <button type="button" className="plus-btn">＋</button>
        <input
          placeholder="Type it, say it, slay it"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" className="icon-btn-small" aria-label="mic">
          <img src={MicSvg} alt="mic" />
        </button>
        <button type="submit" className="icon-btn-small" aria-label="send">
          <img src={SendSvg} alt="send" />
        </button>
      </form>
    </div>
  );
}
