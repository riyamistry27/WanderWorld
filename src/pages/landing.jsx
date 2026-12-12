
import React from "react";
import { Link } from "react-router-dom";
import "../style/landing.css";

function Landing() {
  return (
    <div className="luxury-landing">

      {/* NAVBAR */}
      <nav className="landing-nav">
        <Link to="/" className="brand">
          VOYAGE<span>.</span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </div>

        <Link to="/login" className="nav-book">
          Sign In ↗
        </Link>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-tag">
            ✦ YOUR JOURNEY, OUR PASSION
          </p>

          <h1>
            Escape the ordinary.
            <br />
            <span>Explore the extraordinary.</span>
          </h1>

          <p className="hero-description">
            Discover extraordinary destinations, unforgettable
            experiences and journeys designed around you.
          </p>

          <div className="hero-buttons">
            <a href="#destinations" className="primary-btn">
              Explore Destinations <span>↗</span>
            </a>

            <a href="#experience" className="secondary-btn">
              Discover More ↓
            </a>
          </div>

          <div className="hero-bottom">
            <div>
              <h3>50+</h3>
              <p>Destinations</p>
            </div>

            <div>
              <h3>10K+</h3>
              <p>Happy Travelers</p>
            </div>

            <div>
              <h3>4.9/5</h3>
              <p>Traveler Rating</p>
            </div>
          </div>
        </div>

        <div className="hero-side-text">
          TRAVEL BEYOND LIMITS — 2026
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="intro-section" id="about">
        <p className="section-label">THE ART OF TRAVEL</p>

        <h2>
          Not just a trip.
          <br />
          <span>A collection of moments.</span>
        </h2>

        <p className="intro-description">
          We believe travel is more than visiting places.
          It's about discovering new cultures, meeting people
          and creating memories that last forever.
        </p>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section" id="destinations">

        <div className="section-heading">
          <div>
            <p className="section-label">EXPLORE THE WORLD</p>
            <h2>Places worth <span>discovering.</span></h2>
          </div>

          <p>Curated destinations for extraordinary adventures.</p>
        </div>

        <div className="destination-grid">

          <div className="destination-card bali">
            <div className="destination-info">
              <span>01 / TROPICAL PARADISE</span>
              <h3>Bali, Indonesia</h3>
              <p>Nature · Beaches · Culture</p>
              <a href="/packages">Discover ↗</a>
            </div>
          </div>

          <div className="destination-card switzerland">
            <div className="destination-info">
              <span>02 / MOUNTAIN ESCAPE</span>
              <h3>Switzerland</h3>
              <p>Mountains · Adventure · Luxury</p>
              <a href="/packages">Discover ↗</a>
            </div>
          </div>

          <div className="destination-card maldives">
            <div className="destination-info">
              <span>03 / ISLAND LUXURY</span>
              <h3>Maldives</h3>
              <p>Ocean · Resorts · Relaxation</p>
              <a href="/packages">Discover ↗</a>
            </div>
          </div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section" id="experience">
        <div className="experience-image"></div>

        <div className="experience-content">
          <p className="section-label">TRAVEL DIFFERENTLY</p>

          <h2>
            Your world.
            <br />
            <span>Your adventure.</span>
          </h2>

          <p>
            From hidden destinations to breathtaking landscapes,
            every journey is thoughtfully designed to make
            your travel experience truly unforgettable.
          </p>

          <Link to="/register" className="primary-btn">
            Start Your Journey ↗
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <h2>VOYAGE<span>.</span></h2>
        <p>Discover the world. Create your story.</p>
        <p className="copyright">
          © 2026 VOYAGE Travel. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Landing;
