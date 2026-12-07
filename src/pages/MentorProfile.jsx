
import React, { useState } from "react";
import "./MentorProfile.css";

const initialProfile = {
  name: "Dr. Aditi Sharma",
  email: "aditi.sharma@example.com",
  phone: "+91 98765 43210",
  designation: "Startup Mentor",
  organization: "StartupHub Incubation Centre",
  expertise: "Business Strategy, Marketing, Fundraising",
  experience: "8 years",
  bio: "I enjoy helping early-stage founders turn their ideas into sustainable businesses. My focus areas include business planning, market research, fundraising, and startup growth."
};

function MentorProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [formData, setFormData] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setSaved(false);
  };

  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
    setSaved(false);
  };

  return (
    <div className="mentor-profile-page">
      <div className="mp-page-heading">
        <div>
          <span className="mp-eyebrow">ACCOUNT</span>
          <h1>My Profile</h1>
          <p>View and manage your mentor profile information.</p>
        </div>

        {!isEditing && (
          <button className="mp-edit-btn" onClick={handleEdit}>
            ✎ Edit Profile
          </button>
        )}
      </div>

      <div className="mp-profile-banner">
        <div className="mp-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>

        <div className="mp-banner-info">
          <h2>{profile.name}</h2>
          <p>{profile.designation}</p>
          <span>✉ {profile.email}</span>
        </div>

        <div className="mp-verified">
          <span>✓</span> Mentor Account
        </div>
      </div>

      {saved && (
        <div className="mp-success-message">
          ✓ Your profile has been updated successfully.
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="mp-section">
          <div className="mp-section-heading">
            <div>
              <h3>Personal Information</h3>
              <p>Your basic contact and profile details</p>
            </div>
          </div>

          <div className="mp-form-grid">
            <div className="mp-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="mp-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="mp-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="mp-field">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="mp-field mp-full-width">
              <label>Organization</label>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="mp-section">
          <div className="mp-section-heading">
            <div>
              <h3>Professional Information</h3>
              <p>Share your experience and areas of expertise</p>
            </div>
          </div>

          <div className="mp-form-grid">
            <div className="mp-field">
              <label>Areas of Expertise</label>
              <input
                type="text"
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="mp-field">
              <label>Years of Experience</label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="mp-field mp-full-width">
              <label>About Me</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                disabled={!isEditing}
                rows="5"
              />
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mp-form-actions">
            <button
              type="button"
              className="mp-cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button type="submit" className="mp-save-btn">
              Save Changes
            </button>
          </div>
        )}
      </form>

      <div className="mp-note">
        <span>ℹ</span>
        <p>
          Your profile information helps founders understand your
          professional background and areas where you can guide them.
        </p>
      </div>
    </div>
  );
}

export default MentorProfile;
