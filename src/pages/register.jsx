
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    if (fullName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (fullName.length > 60) {
      setError("Your name cannot exceed 60 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password.length > 128) {
      setError("Password cannot exceed 128 characters.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Add at least one uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Add at least one lowercase letter.");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Add at least one number.");
      return;
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      setError("Add at least one special character.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const storedUsers = localStorage.getItem("wanderWorldUsers");
      const savedUsers = JSON.parse(storedUsers || "[]");

      if (!Array.isArray(savedUsers)) {
        setError("Account data is invalid. Please check your storage.");
        return;
      }

      const alreadyExists = savedUsers.some(
        (user) =>
          typeof user.email === "string" &&
          user.email.toLowerCase() === email
      );

      if (alreadyExists) {
        setError("This email is already registered. Please log in.");
        return;
      }

      const newUser = {
        id: Date.now(),
        fullName,
        email,
        password,
      };

      savedUsers.push(newUser);

      localStorage.setItem(
        "wanderWorldUsers",
        JSON.stringify(savedUsers)
      );

      navigate("/login", {
        replace: true,
        state: {
          message: "Account created successfully! Please log in.",
          registeredEmail: email,
        },
      });
    } catch (err) {
      console.error("Registration error:", err);
      setError("Unable to create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="register-page">
      <section className="register-layout">
        {/* LEFT SIDE: TRAVEL IMAGE */}
        <div className="register-visual">
          <div className="register-visual-top">
            <Link to="/" className="register-brand">
              <span className="register-brand-icon">✈</span>
              <span>WanderWorld</span>
            </Link>

            <span className="register-top-label">
              EXPLORE THE WORLD
            </span>
          </div>

          <div className="register-visual-content">
            <span className="register-image-tag">
              <span className="register-live-dot" />
              YOUR NEXT CHAPTER BEGINS HERE
            </span>

            <h2>
              The world is
              <br />
              waiting for <span>you.</span>
            </h2>

            <p>
              Discover extraordinary places, create unforgettable
              memories, and turn your travel dreams into reality.
            </p>

            <div className="register-travel-note">
              <span className="register-note-icon">✦</span>
              <div>
                <strong>More places. More memories.</strong>
                <span>Your next adventure starts with one step.</span>
              </div>
            </div>
          </div>

          <div className="register-image-footer">
            <span>MADE FOR THE CURIOUS</span>
            <span>01 — EXPLORE MORE</span>
          </div>
        </div>

        {/* RIGHT SIDE: REGISTRATION FORM */}
        <div className="register-form-section">
          <div className="register-mobile-brand">
            <Link to="/" className="register-brand">
              <span className="register-brand-icon">✈</span>
              <span>WanderWorld</span>
            </Link>
          </div>

          <div className="register-form-card">
            <div className="register-heading">
              <span className="register-eyebrow">
                CREATE YOUR ACCOUNT
              </span>

              <h1>
                Start your
                <br />
                next <span>adventure.</span>
              </h1>

              <p>
                Join WanderWorld and make your next journey
                unforgettable.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="register-field">
                <label htmlFor="fullName">Full name</label>
                <div className="register-input-wrap">
                  <span className="register-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4.2 3.1-7 8-7s8 2.8 8 7" />
                    </svg>
                  </span>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    minLength={2}
                    maxLength={60}
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="registerEmail">Email address</label>
                <div className="register-input-wrap">
                  <span className="register-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="5" width="18" height="14" rx="3" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </span>

                  <input
                    id="registerEmail"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="registerPassword">Password</label>
                <div className="register-input-wrap register-password-wrap">
                  <span className="register-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect x="4" y="10" width="16" height="11" rx="3" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      <path d="M12 14v3" />
                    </svg>
                  </span>

                  <input
                    id="registerPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={128}
                    required
                  />

                  <button
                    type="button"
                    className="register-show"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <small className="register-hint">
                  8+ characters with uppercase, lowercase, a number
                  and a special character.
                </small>
              </div>

              <div className="register-field">
                <label htmlFor="confirmPassword">Confirm password</label>
                <div className="register-input-wrap">
                  <span className="register-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="m5 12 4 4L19 6" />
                      <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
                    </svg>
                  </span>

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password again"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    maxLength={128}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="register-error" role="alert">
                  <span aria-hidden="true">!</span>
                  {error}
                </p>
              )}

              <button
                className="register-submit"
                type="submit"
                disabled={submitting}
              >
                <span>
                  {submitting ? "Creating your account..." : "Create Account"}
                </span>
                {!submitting && (
                  <span className="register-submit-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </button>
            </form>

            <div className="register-divider">
              <span />
              <p>YOUR JOURNEY STARTS HERE</p>
              <span />
            </div>

            <p className="register-login-text">
              Already have an account?{" "}
              <Link to="/login">Sign in</Link>
            </p>

            <p className="register-legal">
              By creating an account, you agree to our{" "}
              <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>

            
          </div>
        </div>
      </section>
    </main>
  );
}

export default Register;
