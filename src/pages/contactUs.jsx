
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style/contactus.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Enquiry",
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

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Enquiry",
      message: "",
    });
  };

  return (
    <main className="ww-contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            WE ARE HERE FOR YOU
          </span>

          <h1>
            Let's Plan Your
            <br />
            <span>Next Adventure.</span>
          </h1>

          <p>
            Have a question, need travel advice, or ready to explore
            somewhere new? Our team is here to help you plan a journey
            worth remembering.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-form" className="contact-primary-btn">
              Send Us a Message <span>→</span>
            </a>

            <Link to="/packages" className="contact-secondary-btn">
              Explore Destinations
            </Link>
          </div>
        </div>

        <div className="contact-hero-tag">
          <span className="contact-tag-icon">✦</span>
          <div>
            <strong>Your journey matters</strong>
            <small>Let's make it extraordinary.</small>
          </div>
        </div>
      </section>

      {/* Contact Introduction */}
      <section className="contact-intro">
        <span className="contact-section-label">GET IN TOUCH</span>
        <h2>
          We'd Love to <span>Hear From You</span>
        </h2>
        <p>
          Every great journey starts with a conversation. Choose how
          you'd like to connect with WanderWorld.
        </p>
      </section>

      {/* Contact Cards */}
      <section className="contact-info-grid">
        <article className="contact-info-card">
          <div className="contact-info-icon">✉</div>
          <h3>Email Us</h3>
          <p>Have questions about a destination or package?</p>
          <a href="mailto:hello@yourdomain.com">
            mistryriya79@gmail.com
          </a>
          <small>Replace with your real email address</small>
        </article>

        <article className="contact-info-card">
          <div className="contact-info-icon">☎</div>
          <h3>Call Us</h3>
          <p>Need help with your travel plans?</p>
          <a href="tel:+910000000000">
            +91 9725568872
          </a>
          <small>Replace with your real contact number</small>
        </article>

        <article className="contact-info-card">
          <div className="contact-info-icon">⌖</div>
          <h3>Our Location</h3>
          <p>Looking forward to helping you plan your next trip.</p>
          <span className="contact-info-static">
            Navsari, Gujarat, India
          </span>
          <small>Replace with your actual business location</small>
        </article>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main" id="contact-form">
        <div className="contact-main-info">
          <span className="contact-section-label">LET'S CONNECT</span>

          <h2>
            Tell Us What
            <br />
            You're <span>Dreaming Of.</span>
          </h2>

          <p>
            Whether you're planning a relaxing beach holiday, a mountain
            escape, or an exciting international trip, share your ideas
            with us.
          </p>

          <div className="contact-promise-list">
            <div>
              <span className="contact-check">✓</span>
              <div>
                <strong>Personalized Assistance</strong>
                <p>Get guidance for your travel preferences.</p>
              </div>
            </div>

            <div>
              <span className="contact-check">✓</span>
              <div>
                <strong>Travel Planning Support</strong>
                <p>Explore options that suit your journey.</p>
              </div>
            </div>

            <div>
              <span className="contact-check">✓</span>
              <div>
                <strong>A Friendly Team</strong>
                <p>We are happy to hear your travel ideas.</p>
              </div>
            </div>
          </div>

          <div className="contact-quote">
            <span>“</span>
            <p>
              The world is full of beautiful places. Let's find the
              one that speaks to you.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span className="contact-section-label">WRITE TO US</span>
            <h3>Send a Message</h3>
            <p>Fill in the details below and tell us how we can help.</p>
          </div>

          {submitted && (
            <div className="contact-success" role="status">
              <span>✓</span>
              <div>
                <strong>Thank you for reaching out!</strong>
                <p>
                  Your form passed validation. This demo does not
                  send or save your message yet.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Enquiry Type *</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Tour Packages">Tour Packages</option>
                  <option value="Booking Support">Booking Support</option>
                  <option value="Customized Trip">Customized Trip</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us about your plans or questions..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Your Message <span>→</span>
            </button>

            <p className="contact-form-note">
              * Required fields. Your message is not sent to a server
              until you connect this form to a backend or email service.
            </p>
          </form>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="contact-bottom-cta">
        <div>
          <span>YOUR NEXT STORY STARTS HERE</span>
          <h2>Ready to Discover the World?</h2>
          <p>Find your next destination and make your travel dreams real.</p>
        </div>

        <Link to="/packages" className="contact-cta-btn">
          Explore Tour Packages <span>→</span>
        </Link>
      </section>
    </main>
  );
};

export default ContactUs;
