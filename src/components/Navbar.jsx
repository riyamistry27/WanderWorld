
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Profile from "../pages/profile";
import "../style/navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Open Profile Modal
  const handleProfileClick = () => {
    closeMenu();
    setShowProfileModal(true);
  };

  // Save Profile Information
  const handleProfileSave = (updatedUser) => {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setShowProfileModal(false);
  };

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser({});
    closeMenu();
    setShowProfileModal(false);

    navigate("/login", { replace: true });
  };

  // Profile Initials
  const displayName =
    user.fullName || user.name || user.username || "My Profile";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <header className="site-header">
        <div className="navbar-container">

          {/* Logo */}
          <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <span className="navbar-logo-icon">✈</span>

            <span className="navbar-logo-text">
              Wander<span>World</span>
              <small>EXPLORE BEYOND LIMITS</small>
            </span>
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="navbar-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Navigation Menu */}
          <nav
            className={`navbar-menu ${
              menuOpen ? "navbar-menu-open" : ""
            }`}
          >
            <NavLink to="/home" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>

            <NavLink to="/packages" onClick={closeMenu}>
              Tour Packages
            </NavLink>

            <NavLink to="/book" onClick={closeMenu}>
              Book Now
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>

            <NavLink to="/enquiry" onClick={closeMenu}>
              Enquiry
            </NavLink>

            {/* Profile Button */}
<button
  type="button"
  className="profile-btn"
  onClick={handleProfileClick}
>
  {user.profileImage ? (
    <img
      src={user.profileImage}
      alt="Profile"
      className="navbar-profile-image"
    />
  ) : (
    <span className="navbar-profile-initials">
      👤
    </span>
  )}

  <span>My Profile</span>
</button>

            {/* Logout Button */}
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              <span aria-hidden="true">↪</span> Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Profile Modal */}
      {showProfileModal && (
        <Profile
          user={user}
          onClose={() => setShowProfileModal(false)}
          onSave={handleProfileSave}
        />
      )}
    </>
  );
}
