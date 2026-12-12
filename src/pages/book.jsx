
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../style/book.css";

const Book = () => {
  const location = useLocation();

  // Receive selected tour details from the TourPackage page
  const selectedTour = location.state || {};

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: "2",
    roomType: "Deluxe",
    specialRequest: "",
  });

  const [confirmed, setConfirmed] = useState(false);

  const tourName = selectedTour.name || "Choose Your Dream Tour";
  const tourCountry = selectedTour.country || "Your next destination";
  const tourPrice = Number(selectedTour.price) || 69999;
  const tourDays = selectedTour.days || "Customize your journey";
  const tourImage =
    selectedTour.image ||
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85";

  const travelerCount = Number(formData.travelers);
  const totalPrice = tourPrice * travelerCount;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setConfirmed(true);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <main className="ww-book">
      {/* Booking Hero */}
      <section
        className="booking-hero"
        style={{ backgroundImage: `url("${tourImage}")` }}
      >
        <div className="booking-hero-overlay"></div>

        <div className="booking-hero-content">
          <span className="booking-eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Make Your Next
            <br />
            <span>Adventure Unforgettable.</span>
          </h1>

          <p>
            A few simple details are all it takes to start planning
            your perfect getaway with WanderWorld.
          </p>

          <div className="booking-hero-points">
            <span>✓ Personalized trips</span>
            <span>✓ Carefully planned journeys</span>
            <span>✓ Memorable experiences</span>
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="booking-section">
        <div className="booking-heading">
          <span className="booking-label">PLAN YOUR ESCAPE</span>
          <h2>
            Book Your <span>Dream Trip</span>
          </h2>
          <p>
            Share your travel details and prepare for an incredible
            experience.
          </p>
        </div>

        <div className="booking-layout">
          {/* Booking Form */}
          <div className="booking-form-card">
            {confirmed ? (
              <div className="booking-success">
                <div className="success-icon">✓</div>

                <span className="booking-label">REQUEST SUBMITTED</span>

                <h2>You're One Step Closer!</h2>

                <p>
                  Thank you, {formData.fullName}. Your booking request
                  for <strong>{tourName}</strong> has been prepared.
                </p>

                <div className="success-details">
                  <div>
                    <span>Destination</span>
                    <strong>{tourCountry}</strong>
                  </div>

                  <div>
                    <span>Travel date</span>
                    <strong>{formData.travelDate}</strong>
                  </div>

                  <div>
                    <span>Travelers</span>
                    <strong>{formData.travelers}</strong>
                  </div>

                  <div>
                    <span>Estimated total</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>
                </div>

                <p className="booking-note">
                  This is a demo confirmation. No payment has been
                  processed and no reservation has been sent to a
                  travel provider.
                </p>

                <button
                  type="button"
                  className="booking-submit"
                  onClick={() => setConfirmed(false)}
                >
                  Edit Booking Details
                </button>

                <Link to="/packages" className="booking-back-link">
                  Explore More Packages
                </Link>
              </div>
            ) : (
              <>
                <div className="booking-form-heading">
                  <div>
                    <span className="booking-label">LET'S GET STARTED</span>
                    <h3>Traveler Information</h3>
                  </div>

                  <span className="booking-step">STEP 01</span>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="booking-input-grid">
                    <div className="booking-field">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        pattern="[0-9+\-\s()]{7,20}"
                        title="Enter a valid phone number"
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="travelDate">Travel Date *</label>
                      <input
                        id="travelDate"
                        type="date"
                        name="travelDate"
                        min={new Date().toLocaleDateString("en-CA")}
                        value={formData.travelDate}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="travelers">Number of Travelers</label>
                      <select
                        id="travelers"
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleChange}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? "Traveler" : "Travelers"}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="booking-field">
                      <label htmlFor="roomType">Accommodation</label>
                      <select
                        id="roomType"
                        name="roomType"
                        value={formData.roomType}
                        onChange={handleChange}
                      >
                        <option value="Standard">Standard Room</option>
                        <option value="Deluxe">Deluxe Room</option>
                        <option value="Premium">Premium Room</option>
                        <option value="Luxury">Luxury Suite</option>
                      </select>
                    </div>
                  </div>

                  <div className="booking-field booking-request-field">
                    <label htmlFor="specialRequest">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="specialRequest"
                      name="specialRequest"
                      rows="4"
                      placeholder="Tell us about your preferences, dietary needs, or special occasions..."
                      value={formData.specialRequest}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="booking-form-footer">
                    <p>
                      <span>*</span> Required fields
                    </p>

                    <button type="submit" className="booking-submit">
                      Submit Booking Request
                      <span aria-hidden="true"> →</span>
                    </button>
                  </div>

                  <p className="booking-privacy">
                    Your information is used for this demo booking
                    request only. Connect a backend to securely save
                    and process real bookings.
                  </p>
                </form>
              </>
            )}
          </div>

          {/* Selected Tour Summary */}
          <aside className="booking-summary">
            <div className="summary-image">
              <img src={tourImage} alt={tourName} />

              <span className="summary-image-badge">
                YOUR SELECTED TRIP
              </span>
            </div>

            <div className="summary-content">
              <span className="booking-label">TRIP OVERVIEW</span>

              <h3>{tourName}</h3>

              <p className="summary-location">
                <span aria-hidden="true">⌖</span> {tourCountry}
              </p>

              <div className="summary-detail">
                <span>Duration</span>
                <strong>{tourDays}</strong>
              </div>

              <div className="summary-detail">
                <span>Travelers</span>
                <strong>
                  {travelerCount}{" "}
                  {travelerCount === 1 ? "Person" : "People"}
                </strong>
              </div>

              <div className="summary-detail">
                <span>Room preference</span>
                <strong>{formData.roomType}</strong>
              </div>

              <div className="summary-price">
                <span>Estimated total</span>
                <strong>{formatPrice(totalPrice)}</strong>
                <small>
                  {formatPrice(tourPrice)} per person × {travelerCount}
                </small>
              </div>

              <div className="summary-benefits">
                <p><span>✓</span> Personalized travel planning</p>
                <p><span>✓</span> Flexible trip preferences</p>
                <p><span>✓</span> Support for your travel questions</p>
              </div>

              <Link to="/packages" className="summary-change-link">
                ← Explore Other Packages
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default Book;
