import { useState } from "react";
import "./MyProfile.css";

const initialProfile = {
  fullName: "Aarav Sharma",
  email: "aarav@example.com",
  phone: "",
  college: "",
  course: "BCA",
  year: "",
  bio: "",
  skills: "",
  interests: "",
};

export default function MyProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [saved, setSaved] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <section className="mp-page">
      <div className="mp-heading">
        <div>
          <p className="mp-eyebrow">YOUR ACCOUNT</p>
          <h1>My Profile</h1>
          <p className="mp-subtitle">
            Keep your student and founder details up to date.
          </p>
        </div>
        <div className="mp-avatar">
          {profile.fullName.trim()
            ? profile.fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()
            : "ST"}
        </div>
      </div>

      <form className="mp-form" onSubmit={handleSubmit}>
        <section className="mp-card">
          <div className="mp-card-heading">
            <h2>Personal information</h2>
            <p>How people in StartupHub can identify and contact you.</p>
          </div>

          <div className="mp-fields">
            <label>
              Full name
              <input
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </label>

            <label>
              College / Institution
              <input
                name="college"
                value={profile.college}
                onChange={handleChange}
                placeholder="Your college name"
              />
            </label>

            <label>
              Course
              <input
                name="course"
                value={profile.course}
                onChange={handleChange}
                placeholder="e.g. BCA"
              />
            </label>

            <label>
              Current year
              <select name="year" value={profile.year} onChange={handleChange}>
                <option value="">Select your year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>
        </section>

        <section className="mp-card">
          <div className="mp-card-heading">
            <h2>About you</h2>
            <p>Share a little about yourself and what you want to explore.</p>
          </div>

          <div className="mp-fields mp-fields-single">
            <label>
              Short bio
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows={4}
              />
            </label>

            <label>
              Skills
              <input
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                placeholder="e.g. Research, Design, Communication"
              />
            </label>

            <label>
              Interests
              <input
                name="interests"
                value={profile.interests}
                onChange={handleChange}
                placeholder="e.g. Healthcare, Sustainability, Technology"
              />
            </label>
          </div>
        </section>

        <div className="mp-form-footer">
          {saved && <p className="mp-saved-message">Profile saved for this session.</p>}
          <button type="submit" className="mp-save-button">
            Save profile
          </button>
        </div>
      </form>
    </section>
  );
}