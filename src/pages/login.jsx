
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../style/login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: location.state?.registeredEmail || "",
    password: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    location.state?.message || ""
  );
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Password validation
    if (!password || password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const savedUsers = JSON.parse(
        localStorage.getItem("wanderWorldUsers") || "[]"
      );

      if (!Array.isArray(savedUsers)) {
        setError("Account data is invalid. Please register again.");
        return;
      }

      const user = savedUsers.find(
        (account) =>
          typeof account.email === "string" &&
          account.email.trim().toLowerCase() === email &&
          account.password === password
      );

      if (!user) {
        setError(
          "Incorrect email or password. Please check your details."
        );
        return;
      }

      // Save the current user's public information
      localStorage.setItem(
        "wanderWorldCurrentUser",
        JSON.stringify({
          id: user.id,
          fullName: user.fullName,
          email: user.email,
        })
      );

      localStorage.setItem("wanderWorldLoggedIn", "true");

      // Open the Home page after successful login
      navigate("/home", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      {/* Left-side travel image */}
      <section className="auth-visual">
        <div className="auth-image-overlay" />

        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">✈</span>
          <span>
            Wander<span className="brand-highlight">World</span>
          </span>
        </Link>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">
            YOUR WORLD. YOUR JOURNEY.
          </span>

          <h1>
            Escape the ordinary.
            <br />
            <span>Explore the extraordinary.</span>
          </h1>

          <p>
            Discover breathtaking destinations, unforgettable
            experiences, and places that stay in your heart forever.
          </p>

          <div className="auth-travel-tags">
            <span>✦ Discover</span>
            <span>✦ Experience</span>
            <span>✦ Remember</span>
          </div>
        </div>

        <div className="auth-image-footer">
          <span>WANDER FAR. LIVE FULLY.</span>
          <span>01 — EXPLORE THE WORLD</span>
        </div>
      </section>

      {/* Right-side login form */}
      <section className="auth-form-section">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <span>✈</span> Wander<span className="brand-highlight">World</span>
          </div>

          <div className="auth-card-top">
            <div className="auth-icon">✈</div>
            <span className="auth-status">
              <span className="status-dot" />
              YOUR NEXT ADVENTURE AWAITS
            </span>
          </div>

          <div className="auth-heading">
            <span className="auth-heading-label">WELCOME BACK</span>
            <h2>Let's get you <span>going.</span></h2>
            <p>
              Sign in to continue your journey and explore
              destinations made for you.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="loginEmail">Email address</label>

              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">
                  ✉
                </span>

                <input
                  id="loginEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                  maxLength={254}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="loginPassword">Password</label>
                <span className="auth-secure-label">
                  <span>●</span> SECURE SIGN IN
                </span>
              </div>

              <div className="auth-password">
                <span className="auth-input-icon" aria-hidden="true">
                  ◈
                </span>

                <input
                  id="loginPassword"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  maxLength={128}
                  required
                />

                <button
                  type="button"
                  className="auth-show"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {message && (
              <p className="auth-success" role="status">
                <span>✓</span> {message}
              </p>
            )}

            {error && (
              <p className="auth-error" role="alert">
                <span>!</span> {error}
              </p>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={submitting}
            >
              <span>{submitting ? "Signing in..." : "Sign in to WanderWorld"}</span>
              {!submitting && <span className="auth-submit-arrow">↗</span>}
            </button>
          </form>

          <div className="auth-divider">
            <span />
            <p>YOUR JOURNEY STARTS HERE</p>
            <span />
          </div>

          <p className="auth-footer">
            New to WanderWorld?
            <Link to="/register"> Create your account ↗</Link>
          </p>

         

          <p className="auth-legal">
            By signing in, you agree to our{" "}
            <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
