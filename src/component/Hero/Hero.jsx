import React from "react";
import "./Hero.css";
import heroImage from '../assets/images/heroImage.jpg'; // put your image in assets folder

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Discover the Future of <span>Online Shopping</span>
        </h1>

        <p>
          Shop smarter, faster, and easier. Explore premium products,
          unbeatable deals, and a seamless shopping experience built
          just for you.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Shop Now</button>
          <button className="btn-secondary">Explore Deals</button>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroImage} alt="Ecommerce banner" />
      </div>
    </section>
  );
};

export default Hero;
