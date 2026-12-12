
import React from "react";
import { Link } from "react-router-dom";
import "../style/about.css";

const About = () => {
  const features = [
    {
      icon: "✈️",
      title: "Curated Adventures",
      description:
        "Discover carefully selected destinations and travel experiences designed for unforgettable journeys.",
    },
    {
      icon: "🌍",
      title: "Worldwide Destinations",
      description:
        "Explore beautiful beaches, iconic cities, mountains, and hidden gems across the world.",
    },
    {
      icon: "🤝",
      title: "Personalized Service",
      description:
        "Find travel options that match your interests, schedule, and budget.",
    },
    {
      icon: "💎",
      title: "Quality Experiences",
      description:
        "Enjoy thoughtfully planned trips with comfort, convenience, and memorable moments.",
    },
  ];

  const values = [
    {
      number: "01",
      title: "Passion for Travel",
      description:
        "We believe every journey creates new memories, perspectives, and opportunities.",
    },
    {
      number: "02",
      title: "Trust & Transparency",
      description:
        "We aim to make planning your next adventure clear, simple, and stress-free.",
    },
    {
      number: "03",
      title: "Every Journey Matters",
      description:
        "Your travel goals inspire us to help you discover experiences worth remembering.",
    },
  ];

  return (
    <main className="ww-about">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span className="about-eyebrow">
            DISCOVER THE WORLD WITH WANDERWORLD
          </span>

          <h1>
            More than a trip.
            <br />
            <span>A world of possibilities.</span>
          </h1>

          <p>
            We help turn your travel dreams into meaningful journeys,
            unforgettable experiences, and stories you'll love to share.
          </p>

          <div className="about-hero-buttons">
            <Link to="/packages" className="about-btn about-btn-primary">
              Explore Destinations <span>↗</span>
            </Link>

            <Link to="/contact" className="about-btn about-btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="about-hero-label">
          <span>✦</span> YOUR JOURNEY STARTS HERE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro section-space">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85"
            alt="Beautiful mountain landscape"
          />

          <div className="about-image-badge">
            <span className="about-badge-icon">✦</span>
            <div>
              <strong>Explore More</strong>
              <small>Experience the extraordinary</small>
            </div>
          </div>
        </div>

        <div className="about-intro-text">
          <span className="about-section-label">WHO WE ARE</span>

          <h2>
            The world is full of
            <span> stories waiting for you.</span>
          </h2>

          <p>
            Welcome to WanderWorld, your companion for discovering incredible
            destinations and planning exciting travel experiences.
          </p>

          <p>
            From tropical escapes and peaceful mountain retreats to vibrant
            cities and cultural adventures, we bring travel inspiration and
            useful planning options together in one place.
          </p>

          <p>
            Our goal is to make exploring the world feel easier, more exciting,
            and accessible to every kind of traveler.
          </p>

          <Link to="/packages" className="about-text-link">
            Find your next adventure <span>→</span>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features section-space">
        <div className="about-section-heading">
          <span className="about-section-label">THE WANDERWORLD DIFFERENCE</span>
          <h2>
            Travel better.
            <span> Discover more.</span>
          </h2>
          <p>
            Everything you need to start planning a journey that feels like
            yours.
          </p>
        </div>

        <div className="about-feature-grid">
          {features.map((feature, index) => (
            <article className="about-feature-card" key={feature.title}>
              <div className="about-feature-top">
                <span className="about-feature-icon">{feature.icon}</span>
                <span className="about-feature-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="about-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="about-mission">
        <div className="about-mission-image">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
            alt="Traveler enjoying a scenic destination"
          />
        </div>

        <div className="about-mission-content">
          <span className="about-section-label">OUR MISSION</span>

          <h2>
            Inspire curiosity.
            <br />
            <span>Make every journey count.</span>
          </h2>

          <p>
            Our mission is to inspire people to explore new places, experience
            different cultures, and create memories beyond the ordinary.
          </p>

          <p>
            We want to make travel planning a more enjoyable experience by
            bringing destination inspiration and useful travel information
            together.
          </p>

          <Link to="/enquiry" className="about-btn about-btn-primary">
            Plan Your Journey <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values section-space">
        <div className="about-section-heading">
          <span className="about-section-label">WHAT GUIDES US</span>
          <h2>
            Our values,
            <span> your adventure.</span>
          </h2>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value-item" key={value.number}>
              <span className="about-value-number">{value.number}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <div className="about-cta-content">
          <span className="about-section-label">YOUR NEXT CHAPTER AWAITS</span>

          <h2>
            The world is calling.
            <br />
            <span>Will you answer?</span>
          </h2>

          <p>
            Start exploring destinations and find inspiration for your next
            unforgettable adventure.
          </p>

          <Link to="/packages" className="about-btn about-btn-primary">
            Start Exploring <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
