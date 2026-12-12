
import React, { useEffect, useState } from "react";
import "../style/profile.css";

export default function Profile({ user, onClose, onSave }) {
  const [name, setName] = useState(
    user?.fullName || user?.name || user?.username || ""
  );

  const [phone, setPhone] = useState(user?.phone || "");
  const [photo, setPhoto] = useState(user?.profileImage || "");
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    setName(user?.fullName || user?.name || user?.username || "");
    setPhone(user?.phone || "");
    setPhoto(user?.profileImage || "");
  }, [user]);

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Please choose an image smaller than 2 MB.");
      return;
    }

    setPhotoError("");

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result);
    };

    reader.onerror = () => {
      setPhotoError("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();

    const updatedUser = {
      ...user,
      name: name.trim(),
      fullName: name.trim(),
      phone: phone.trim(),
      profileImage: photo,
    };

    onSave(updatedUser);
  };

  return (
    <div className="premium-profile-overlay" onClick={onClose}>
      <section
        className="premium-profile-card"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="premium-profile-close"
          onClick={onClose}
          aria-label="Close profile"
        >
          ×
        </button>

        <div className="profile-top-design">
          <span className="profile-top-star">✦</span>
          <span className="profile-top-label">WANDERWORLD MEMBER</span>
          <h2>Your Travel Profile</h2>
          <p>Make every journey personal.</p>
        </div>

        <form className="premium-profile-form" onSubmit={handleSave}>
          <div className="profile-photo-section">
            <div className="profile-photo-wrapper">
              {photo ? (
                <img
                  src={photo}
                  alt="Your profile"
                  className="profile-photo-preview"
                />
              ) : (
                <div className="profile-photo-placeholder">
                  {initials || "T"}
                </div>
              )}

              <label
                htmlFor="profilePhotoUpload"
                className="profile-photo-edit"
                title="Upload profile photo"
              >
                ✎
              </label>

              <input
                id="profilePhotoUpload"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                hidden
              />
            </div>

            <h3>{name || "Traveller"}</h3>
            <p>Upload your favourite profile photo</p>

            {photoError && (
              <p className="profile-photo-error">{photoError}</p>
            )}
          </div>

          <div className="profile-form-fields">
            <div className="profile-field">
              <label htmlFor="profileFullName">Full Name</label>
              <input
                id="profileFullName"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profileEmailAddress">Email Address</label>
              <input
                id="profileEmailAddress"
                type="email"
                value={user?.email || ""}
                placeholder="Email address"
                disabled
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profilePhoneNumber">Phone Number</label>
              <input
                id="profilePhoneNumber"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="profile-form-actions">
            <button
              type="button"
              className="profile-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="profile-update-btn">
              Save Changes <span>→</span>
            </button>
          </div>

          <p className="profile-security-note">
            ✦ Your travel profile, all in one place.
          </p>
        </form>
      </section>
    </div>
  );
}
