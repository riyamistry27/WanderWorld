import React from "react";
import { Link } from "react-router-dom";
import "../style/home.css";

const destinations = [
  {
    name: "Bali, Indonesia",
    country: "Indonesia",
    price: "₹69,999",
    days: "6 Days / 5 Nights",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
    tag: "TROPICAL ESCAPE",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    price: "₹1,29,999",
    days: "7 Days / 6 Nights",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85",
    tag: "MOUNTAIN ADVENTURE",
  },
  {
    name: "Paris, France",
    country: "France",
    price: "₹89,999",
    days: "5 Days / 4 Nights",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    tag: "CITY EXPERIENCE",
  },
  {
    name: "Maldives",
    country: "Maldives",
    price: "₹1,19,999",
    days: "6 Days / 5 Nights",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85",
    tag: "LUXURY RETREAT",
  },
];

const benefits = [
  {
    icon: "✈",
    title: "Curated Journeys",
    text: "Discover handpicked destinations for memorable experiences.",
  },
  {
    icon: "◎",
    title: "Easy Trip Planning",
    text: "Explore tour options and plan your next holiday with ease.",
  },
  {
    icon: "◇",
    title: "Experiences for Everyone",
    text: "Find inspiration for family holidays, adventures and escapes.",
  },
];

export default function Home() {
  return (
    <div className="ww-home">
      {/* Hero Section */}
      <section className="ww-hero">
        <div className="ww-hero-overlay"></div>

        <div className="ww-hero-content">
          <div className="ww-hero-badge">
            <span className="ww-live-dot"></span>
            YOUR NEXT ADVENTURE STARTS HERE
          </div>

          <h1>
  <span style={{ color: "#FCA311" }}>The world is yours</span>{" "}
  <span style={{ color: "#00C2A8" }}>to discover</span>
</h1>

          <p>
            Escape the ordinary. Explore extraordinary destinations,
            experience new cultures, and turn your travel dreams into
            unforgettable memories.
          </p>

          <div className="ww-hero-actions">
            <Link to="/packages" className="ww-btn ww-btn-primary">
              Explore Destinations <span>↗</span>
            </Link>

            <Link to="/about" className="ww-btn ww-btn-glass">
              Discover Our Story
            </Link>
          </div>

          <div className="ww-hero-trust">
            <div className="ww-avatar-stack">
              <span>R</span>
              <span>A</span>
              <span>M</span>
              <span>+</span>
            </div>

            <div>
              <strong>Your next story awaits</strong>
              <small>Find inspiration for your next journey</small>
            </div>
          </div>
        </div>

        <div className="ww-hero-side-label">
          EXPLORE MORE. WORRY LESS.
        </div>

        <a href="#ww-destinations" className="ww-scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <span className="ww-scroll-line"></span>
        </a>
      </section>

      {/* Quick Search / Intro */}
      <section className="ww-intro-strip">
        <div className="ww-intro-item">
          <span className="ww-intro-icon">✦</span>
          <div>
            <strong>Extraordinary places</strong>
            <small>Explore beyond the ordinary</small>
          </div>
        </div>

        <div className="ww-intro-divider"></div>

        <div className="ww-intro-item">
          <span className="ww-intro-icon">⌖</span>
          <div>
            <strong>Worldwide inspiration</strong>
            <small>From city lights to island life</small>
          </div>
        </div>

        <div className="ww-intro-divider"></div>

        <div className="ww-intro-item">
          <span className="ww-intro-icon">↗</span>
          <div>
            <strong>Your journey, your way</strong>
            <small>Find a trip that fits your dreams</small>
          </div>
        </div>
      </section>

      {/* Destination Section */}
      <section className="ww-section" id="ww-destinations">
        <div className="ww-section-heading">
          <div>
            <span className="ww-section-eyebrow">CURATED FOR YOU</span>
            <h2>
              Places that make
              <br />
              <span>you feel alive.</span>
            </h2>
          </div>

          <div className="ww-section-description">
            <p>
              From turquoise waters to breathtaking mountains, discover
              destinations that inspire your next great adventure.
            </p>

            <Link to="/packages" className="ww-text-link">
              View all destinations <span>→</span>
            </Link>
          </div>
        </div>

        <div className="ww-destination-grid">
          {destinations.map((destination, index) => (
            <article
              className={`ww-destination-card ww-destination-${index + 1}`}
              key={destination.name}
            >
              <img
                src={destination.image}
                alt={destination.name}
                loading="lazy"
              />

              <div className="ww-card-shade"></div>

              <span className="ww-destination-tag">
                {destination.tag}
              </span>

              <div className="ww-destination-info">
                <span className="ww-destination-country">
                  {destination.country}
                </span>

<h3 style={{ color: "#FCA311" }}>{destination.name}</h3>
                <div className="ww-destination-bottom">
                  <div>
                    <small>PACKAGE FROM</small>
                    <strong>{destination.price}</strong>
                    <small>{destination.days}</small>
                  </div>

                  <Link
                    to="/book"
                    state={{
                      tour: destination.name,
                      country: destination.country,
                      price: destination.price,
                    }}
                    className="ww-card-arrow"
                    aria-label={`Book ${destination.name}`}
                  >
                    ↗
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="ww-price-note">
          *Prices are illustrative estimates for this website demonstration.
          Actual travel prices may vary.
        </p>
      </section>

      {/* Experience Section */}
      <section className="ww-experience">
        <div className="ww-experience-image">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful lake surrounded by mountains"
            loading="lazy"
          />

          <div className="ww-image-caption">
            <span>01 / ENDLESS POSSIBILITIES</span>
            <strong>Find your kind of extraordinary.</strong>
          </div>
        </div>

        <div className="ww-experience-content">
          <span className="ww-section-eyebrow">MORE THAN JUST A TRIP</span>

          <h2>
            Travel is not
            <br />
            just seeing places.
            <br />
            <span>It's feeling alive.</span>
          </h2>

          <p>
            The best journeys are the ones that stay with you. WanderWorld
            helps you explore destinations, discover different cultures,
            and find inspiration for experiences worth remembering.
          </p>

          <div className="ww-experience-points">
            <div>
              <span>01</span>
              <p>
                <strong>Discover something new</strong>
                <small>Find destinations beyond your usual plans.</small>
              </p>
            </div>

            <div>
              <span>02</span>
              <p>
                <strong>Make every moment count</strong>
                <small>Explore experiences that match your interests.</small>
              </p>
            </div>

            <div>
              <span>03</span>
              <p>
                <strong>Create lasting memories</strong>
                <small>Make your next adventure uniquely yours.</small>
              </p>
            </div>
          </div>

          <Link to="/about" className="ww-btn ww-btn-dark">
            More About Us <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="ww-benefits-section">
        <div className="ww-section-heading ww-centered-heading">
          <span className="ww-section-eyebrow">THE WANDERWORLD DIFFERENCE</span>
          <h2>
            Your journey.
            <span> Our inspiration.</span>
          </h2>
          <p>
            A little inspiration goes a long way when planning your next
            adventure.
          </p>
        </div>

        <div className="ww-benefits-grid">
          {benefits.map((benefit, index) => (
            <article className="ww-benefit-card" key={benefit.title}>
              <div className="ww-benefit-number">
                0{index + 1}
              </div>

              <div className="ww-benefit-icon">{benefit.icon}</div>

              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>

              <Link to="/packages" className="ww-benefit-link">
                Start exploring <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="ww-final-cta">
        <div className="ww-final-cta-bg"></div>

        <div className="ww-final-cta-content">
          <span className="ww-section-eyebrow">
            THE WORLD IS CALLING
          </span>

         <h2>
  <span style={{ color: "#FCA311" }}>Your next chapter</span>
  <br />
  <span style={{ color: "#00C2A8" }}>starts somewhere new.</span>
</h2>
          <p>
            Make room for new places, new perspectives, and memories
            you will carry forever.
          </p>

          <div className="ww-hero-actions">
            <Link to="/packages" className="ww-btn ww-btn-primary">
              Find Your Next Trip <span>↗</span>
            </Link>

            <Link to="/enquiry" className="ww-btn ww-btn-glass">
              Plan Your Journey
            </Link>
          </div>
        </div>

        <div className="ww-cta-decoration">W</div>
      </section>
    </div>
  );
}