
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style/enquiry.css";

const Enquiry = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    travelers: "2",
    budget: "₹50,000 – ₹1,00,000",
    travelStyle: "Leisure & Relaxation",
    accommodation: "Deluxe Hotel",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <main className="ww-enquiry">
      {/* Premium Hero */}
      <section className="enquiry-hero">
        <div className="enquiry-hero-overlay"></div>

        <div className="enquiry-hero-content">
          <span className="enquiry-eyebrow">
            YOUR DREAM TRIP, YOUR WAY
          </span>

          <h1>
            Every Great Journey
            <br />
            Begins with <span>You.</span>
          </h1>

          <p>
            Tell us what inspires you. We'll help you explore travel
            possibilities and plan an experience that feels uniquely yours.
          </p>

          <div className="enquiry-hero-points">
            <span>✦ Personalized itineraries</span>
            <span>✦ Flexible travel options</span>
            <span>✦ Unforgettable experiences</span>
          </div>
        </div>

        <div className="enquiry-hero-note">
          <span className="enquiry-note-icon">✈</span>
          <div>
            <strong>Your adventure awaits</strong>
            <small>Let's start planning today.</small>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="enquiry-intro">
        <span className="enquiry-section-label">
          PLAN WITH WANDERWORLD
        </span>

        <h2>
          Your Trip. <span>Your Preferences.</span>
        </h2>

        <p>
          Share a few details about your ideal holiday, and start
          shaping your next travel experience.
        </p>
      </section>

      {/* Enquiry Form and Summary */}
      <section className="enquiry-main">
        <div className="enquiry-form-card">
          <div className="enquiry-form-heading">
            <div>
              <span className="enquiry-section-label">
                TRAVEL ENQUIRY
              </span>
              <h3>Design Your Dream Holiday</h3>
              <p>
                Complete the details below to describe your ideal trip.
              </p>
            </div>

            <span className="enquiry-step">01 / PLAN</span>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="enquiry-success" role="status">
              <span className="enquiry-success-icon">✓</span>
              <div>
                <strong>Enquiry details completed!</strong>
                <p>
                  Thank you, {formData.fullName}. Your enquiry has been
                  validated in this demo. It has not been sent or saved
                  to a server.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Personal Details */}
            <div className="enquiry-form-section">
              <div className="enquiry-subheading">
                <span>01</span>
                <h4>Your Information</h4>
              </div>

              <div className="enquiry-grid">
                <div className="enquiry-field">
                  <label htmlFor="enquiry-name">
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-email">
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="enquiry-field enquiry-full-width">
                  <label htmlFor="enquiry-phone">
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your contact number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[0-9+() -]{7,20}"
                    title="Enter a valid phone number"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Trip Details */}
            <div className="enquiry-form-section">
              <div className="enquiry-subheading">
                <span>02</span>
                <h4>Your Travel Plans</h4>
              </div>

              <div className="enquiry-grid">
                <div className="enquiry-field enquiry-full-width">
                  <label htmlFor="enquiry-destination">
                    Preferred Destination *
                  </label>

                  <select
                    id="enquiry-destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Choose your dream destination
                    </option>
                    <option value="Bali, Indonesia">
                      Bali, Indonesia
                    </option>
                    <option value="Switzerland">
                      Switzerland
                    </option>
                    <option value="Paris, France">
                      Paris, France
                    </option>
                    <option value="Maldives">Maldives</option>
                    <option value="Dubai, UAE">Dubai, UAE</option>
                    <option value="Tokyo, Japan">
                      Tokyo, Japan
                    </option>
                    <option value="Santorini, Greece">
                      Santorini, Greece
                    </option>
                    <option value="Explore Multiple Destinations">
                      Explore Multiple Destinations
                    </option>
                    <option value="Not Decided Yet">
                      Not Decided Yet
                    </option>
                  </select>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-departure">
                    Departure Date *
                  </label>
                  <input
                    id="enquiry-departure"
                    type="date"
                    name="departureDate"
                    min={today}
                    value={formData.departureDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-return">
                    Return Date *
                  </label>
                  <input
                    id="enquiry-return"
                    type="date"
                    name="returnDate"
                    min={formData.departureDate || today}
                    value={formData.returnDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-travelers">
                    Number of Travelers
                  </label>
                  <select
                    id="enquiry-travelers"
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                      (number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Traveler" : "Travelers"}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-budget">
                    Estimated Total Budget
                  </label>
                  <select
                    id="enquiry-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option>Under ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000 – ₹2,00,000</option>
                    <option>₹2,00,000 – ₹5,00,000</option>
                    <option>Above ₹5,00,000</option>
                    <option>Flexible Budget</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="enquiry-form-section">
              <div className="enquiry-subheading">
                <span>03</span>
                <h4>Travel Preferences</h4>
              </div>

              <div className="enquiry-grid">
                <div className="enquiry-field">
                  <label htmlFor="enquiry-style">
                    Travel Style
                  </label>
                  <select
                    id="enquiry-style"
                    name="travelStyle"
                    value={formData.travelStyle}
                    onChange={handleChange}
                  >
                    <option>Leisure & Relaxation</option>
                    <option>Adventure & Exploration</option>
                    <option>Romantic Getaway</option>
                    <option>Family Holiday</option>
                    <option>Cultural Experience</option>
                    <option>Luxury Travel</option>
                    <option>Honeymoon</option>
                  </select>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-accommodation">
                    Accommodation
                  </label>
                  <select
                    id="enquiry-accommodation"
                    name="accommodation"
                    value={formData.accommodation}
                    onChange={handleChange}
                  >
                    <option>Budget Stay</option>
                    <option>Standard Hotel</option>
                    <option>Deluxe Hotel</option>
                    <option>Luxury Resort</option>
                    <option>Private Villa</option>
                    <option>Flexible / Recommend for Me</option>
                  </select>
                </div>

                <div className="enquiry-field enquiry-full-width">
                  <label htmlFor="enquiry-message">
                    Additional Requirements
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about special requests, activities, preferred experiences, or anything else we should know..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Working Submit Button */}
            <button
              type="submit"
              className="enquiry-submit-btn"
            >
              Submit Travel Enquiry <span>→</span>
            </button>

            <p className="enquiry-form-note">
              * Required fields. Submitting this demo form does not
              create a reservation or send your information.
            </p>
          </form>
        </div>

        {/* Live Trip Summary */}
        <aside className="enquiry-summary">
          <div className="enquiry-summary-image">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85"
              alt="Tropical destination with beautiful scenery"
            />
            <span>YOUR NEXT ADVENTURE</span>
          </div>

          <div className="enquiry-summary-content">
            <span className="enquiry-section-label">
              YOUR TRIP SNAPSHOT
            </span>

            <h3>
              {formData.destination || "Your Dream Destination"}
            </h3>

            <p className="enquiry-summary-description">
              Your preferences, brought together in one place.
            </p>

            <div className="enquiry-summary-row">
              <span>Departure</span>
              <strong>
                {formData.departureDate || "Choose a date"}
              </strong>
            </div>

            <div className="enquiry-summary-row">
              <span>Return</span>
              <strong>
                {formData.returnDate || "Choose a date"}
              </strong>
            </div>

            <div className="enquiry-summary-row">
              <span>Travelers</span>
              <strong>
                {formData.travelers}{" "}
                {formData.travelers === "1" ? "Person" : "People"}
              </strong>
            </div>

            <div className="enquiry-summary-row">
              <span>Travel style</span>
              <strong>{formData.travelStyle}</strong>
            </div>

            <div className="enquiry-summary-row">
              <span>Accommodation</span>
              <strong>{formData.accommodation}</strong>
            </div>

            <div className="enquiry-budget-box">
              <span>Your estimated budget</span>
              <strong>{formData.budget}</strong>
              <small>Total trip budget selected by you</small>
            </div>

            <div className="enquiry-summary-benefits">
              <p><span>✓</span> Tailored travel preferences</p>
              <p><span>✓</span> Flexible destination options</p>
              <p><span>✓</span> A plan built around your needs</p>
            </div>

            <Link to="/packages" className="enquiry-explore-link">
              Browse Tour Packages <span>→</span>
            </Link>
          </div>
        </aside>
      </section>

      {/* Bottom CTA */}
      <section className="enquiry-bottom">
        <div className="enquiry-bottom-icon">✈</div>

        <div className="enquiry-bottom-text">
          <span>THE WORLD IS WAITING</span>
          <h2>Have a Destination in Mind?</h2>
          <p>
            Explore our tour packages and find inspiration for your next trip.
          </p>
        </div>

        <Link to="/packages" className="enquiry-bottom-btn">
          Explore Packages →
        </Link>
      </section>
    </main>
  );
};

export default Enquiry;
