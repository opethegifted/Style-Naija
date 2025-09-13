import React from "react";
import "./Hero.css";
import HeroImg1 from "../assets/heroimg-1.jpg";
import HeroImg2 from "../assets/heroimg-2.jpg";

import Zigzag1 from "../assets/zigzagimg-1.svg";
import Zigzag2 from "../assets/zigzagimg2.svg";
import Star1 from "../assets/star.svg";
import Star2 from "../assets/starimg2.svg";
import Star3 from "../assets/starimg3.svg";
import Star4 from "../assets/starimg4.svg";
const Hero = () => {
  return (
    <section className="hero">
      {/* Left Oval Image */}
      <div className="hero-img hero-img-left">
        <img src={HeroImg1} alt="Style Naija Fashion 1" />
      </div>

      {/* Text Content */}
      <div className="hero-content">
        <h3 className="hero-subtitle">Unique Styles</h3>
        <h1 className="hero-title">Redefining Fashion</h1>
        <p className="hero-desc">
          Having issues thinking of a new style? Having issues explaining the
          style in your head to the tailor? Having issues visualizing how an
          outfit would look on your body? Having issues finding a reliable and
          skilled tailor? Having issues picking the right accessories and
          combining the right colours? <br /> <br />
          <strong>Style Naija is here for you.</strong>
        </p>
        <button className="hero-btn">Get Your Style</button>
      </div>

      {/* Right Oval Image */}
      <div className="hero-img hero-img-right">
        <img src={HeroImg2} alt="Style Naija Fashion 2" />
      </div>

      {/* Decorative SVGs */}
      <img src={Zigzag1} alt="zigzag" className="zigzag zigzag-1" />
      <img src={Zigzag2} alt="zigzag" className="zigzag zigzag-2" />
      <img src={Star1} alt="star" className="star star-1" />
      <img src={Star2} alt="star" className="star star-2" />
      <img src={Star3} alt="star" className="star star-3" />
      <img src={Star4} alt="star" className="star star-4" />
    </section>
  );
};

export default Hero;
