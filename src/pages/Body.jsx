import React from "react";
import FindTailorSection from "../assets/findtailor.svg";
import NextOutfitSection from "../assets/nextoutfit.svg";
import CraftedImg from "../assets/craftedjustforyou.png"; 
import PeopleImg from "../assets/people.png";
import DesiredStylesSVG from "../assets/desiredstyles.svg";
import EarthSVG from "../assets/earth.svg";
import RectangleBg from "../assets/rectangle.svg";

import { Mail } from "lucide-react";


import "./body.css";

const Body = () => {
  return (
    <div className="body-wrapper">
      {/* Services Section (SVG) */}
      <section className="services-section">
        <img
          src={FindTailorSection}
          alt="We Offer Best Services"
          className="section-svg"
        />
      </section>

      {/* Next Outfit Section (SVG) */}
      <section className="nextoutfit-section">
        <img
          src={NextOutfitSection}
          alt="Get Your Next Outfit In 3 Easy Steps"
          className="section-svg"
        />
      </section>

      {/* Crafted Section */}
      <section className="crafted">
        <h2 className="crafted-title">Crafted out just for you</h2>

        <div className="crafted-frame">
          <div className="crafted-card">
            <img
              src={CraftedImg}
              alt="Red floral dress"
              className="crafted-img"
            />
            <div className="crafted-text">
              <h3>Red floral dress</h3>
              <p>Perfect blend of red, serving that dinner look</p>
            </div>
          </div>

          <div className="crafted-card">
            <img
              src={CraftedImg}
              alt="Blue Ankara top"
              className="crafted-img"
            />
            <div className="crafted-text">
              <h3>Blue Ankara top</h3>
              <p>Stylish Ankara top for casual occasions</p>
            </div>
          </div>

          <div className="crafted-card">
            <img
              src={CraftedImg}
              alt="Native agbada"
              className="crafted-img"
            />
            <div className="crafted-text">
              <h3>Native agbada</h3>
              <p>Traditional look redefined with class</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2 className="testimonials-title">What people say about Us</h2>

        <div className="testimonials-container">
          <article className="testimonial-card">
            <img
              src={PeopleImg}
              alt="Mike Taylor"
              className="testimonial-img"
            />
            <p className="testimonial-text">
              “On the Windows talking painted pasture yet its express parties
              use. Sure last upon he same as knew next. Of believed or diverted
              no.”
            </p>
            <div className="testimonial-name">Mike Taylor</div>
            <div className="testimonial-location">Ikeja, Lagos</div>
          </article>

          <article className="testimonial-card">
            <img
              src={PeopleImg}
              alt="Jane Doe"
              className="testimonial-img"
            />
            <p className="testimonial-text">
              “The tailoring service was seamless and fast. I love how my outfit
              turned out exactly like I imagined.”
            </p>
            <div className="testimonial-name">Jane Doe</div>
            <div className="testimonial-location">Abuja, Nigeria</div>
          </article>

          <article className="testimonial-card">
            <img
              src={PeopleImg}
              alt="Samuel Ade"
              className="testimonial-img"
            />
            <p className="testimonial-text">
              “A friend recommended this platform, and now I can’t stop using it
              for all my outfit needs. Amazing experience!”
            </p>
            <div className="testimonial-name">Samuel Ade</div>
            <div className="testimonial-location">Port Harcourt</div>
          </article>
        </div>
      </section>

      {/* Desired Styles Section (SVG as whole section) */}
      <section className="desired-styles-section">
        <img
          src={DesiredStylesSVG}
          alt="Get your desired styles automatically in 10 seconds"
          className="section-svg"
        />
      </section>


      {/* We Are Here to Help Section */}
       <section className="help-section">
      <div className="help-content">
        {/* Left Text Content */}
        <div className="help-text">
          <h2 className="help-title">We are here to help</h2>
          <p className="help-description">
            Our user advocates are standing by to help you.<br />
            Ask your question and we’ll respond promptly.<br />
            We’re here to make sure you get the support<br />
            you need, whenever you need it.
          </p>

          <button className="help-button">Contact Support</button>
        </div>

        {/* Right SVG Image */}
        <div className="help-image">
          <img src={EarthSVG} alt="Earth illustration" />
        </div>
      </div>
    </section>

   {/* Subscribe Section */}
{/* Subscribe Section */}
<section className="subscribe">
  <div className="subscribe-container">
    <div className="subscribe-content">
      <h2 className="subscribe-title">
        Subscribe to get information, latest news and other <br />
        interesting offers about Style Naija
      </h2>

      <div className="subscribe-form">
        <div className="input-wrapper">
          <img src="/src/assets/mail.svg" alt="mail icon" className="email-icon" />
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="subscribe-input" 
          />
        </div>
        <button className="subscribe-button">Subscribe</button>
      </div>
    </div>
  </div>
</section>


    </div>
  );
};

export default Body;
