import React, { useState } from "react";
import "./Mentorship.css";

const mentors = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Startup Founder",
    company: "NexaTech",
    expertise: ["Startup Strategy", "Fundraising", "Product Development"],
    experience: "8 years experience",
    initials: "AM",
    color: "purple",
    availability: "Available this week",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Product Designer",
    company: "Designly",
    expertise: ["UI/UX Design", "Design Thinking", "User Research"],
    experience: "6 years experience",
    initials: "PS",
    color: "pink",
    availability: "Available next week",
  },
  {
    id: 3,
    name: "Rohan Das",
    role: "Technology Consultant",
    company: "CloudBridge",
    expertise: ["Web Development", "Technology", "Career Guidance"],
    experience: "10 years experience",
    initials: "RD",
    color: "blue",
    availability: "Available this week",
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    role: "Marketing Lead",
    company: "GrowMore",
    expertise: ["Digital Marketing", "Branding", "Business Growth"],
    experience: "7 years experience",
    initials: "SK",
    color: "orange",
    availability: "Available this week",
  },
];

function Mentorship() {
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [requestedMentors, setRequestedMentors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("All");

  const expertiseOptions = [
    "All",
    "Startup Strategy",
    "UI/UX Design",
    "Web Development",
    "Digital Marketing",
  ];

  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.expertise.some((item) =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesExpertise =
      selectedExpertise === "All" ||
      mentor.expertise.includes(selectedExpertise);

    return matchesSearch && matchesExpertise;
  });

  const handleRequestSession = (mentor) => {
    setRequestedMentors((current) =>
      current.includes(mentor.id) ? current : [...current, mentor.id]
    );
    setSelectedMentor(null);
  };

  return (
    <div className="mentorship-page">
      <header className="mentorship-header">
        <div>
          <span className="mentorship-eyebrow">STUDENT PORTAL</span>
          <h1>Mentorship</h1>
          <p>
            Learn from experienced professionals and get guidance for your
            startup journey.
          </p>
        </div>

        <div className="mentorship-header-icon">✦</div>
      </header>

      <section className="mentorship-banner">
        <div className="mentorship-banner-copy">
          <span>YOUR NEXT STEP STARTS HERE</span>
          <h2>Guidance from people who’ve been there.</h2>
          <p>
            Connect with mentors who can help you develop your ideas, build
            skills, and move forward with confidence.
          </p>
        </div>
        <div className="mentorship-banner-art" aria-hidden="true">
          <span>✦</span>
          <span>↗</span>
          <span>○</span>
        </div>
      </section>

      <section className="mentorship-controls">
        <div className="mentorship-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="text"
            placeholder="Search mentors or expertise..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={selectedExpertise}
          onChange={(event) => setSelectedExpertise(event.target.value)}
          aria-label="Filter by expertise"
        >
          {expertiseOptions.map((option) => (
            <option value={option} key={option}>
              {option === "All" ? "All Expertise" : option}
            </option>
          ))}
        </select>
      </section>

      <div className="mentorship-section-heading">
        <div>
          <h2>Meet your mentors</h2>
          <p>{filteredMentors.length} mentor(s) available</p>
        </div>
      </div>

      {filteredMentors.length === 0 ? (
        <div className="mentorship-empty">
          <div>⌕</div>
          <h3>No mentors found</h3>
          <p>Try another search or choose a different expertise.</p>
        </div>
      ) : (
        <section className="mentorship-grid">
          {filteredMentors.map((mentor) => {
            const hasRequested = requestedMentors.includes(mentor.id);

            return (
              <article className="mentor-card" key={mentor.id}>
                <div className="mentor-card-top">
                  <div className={`mentor-avatar ${mentor.color}`}>
                    {mentor.initials}
                  </div>
                  <span className="mentor-availability">
                    <span className="mentor-availability-dot" />
                    {mentor.availability}
                  </span>
                </div>

                <h3>{mentor.name}</h3>
                <p className="mentor-role">
                  {mentor.role} <span>at {mentor.company}</span>
                </p>
                <p className="mentor-experience">{mentor.experience}</p>

                <div className="mentor-expertise">
                  {mentor.expertise.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <button
                  className={`mentor-request-button ${
                    hasRequested ? "requested" : ""
                  }`}
                  onClick={() => setSelectedMentor(mentor)}
                  disabled={hasRequested}
                >
                  {hasRequested ? "Request Sent ✓" : "Request Session"}
                </button>
              </article>
            );
          })}
        </section>
      )}

      {requestedMentors.length > 0 && (
        <section className="mentorship-requests">
          <h2>Your session requests</h2>
          <p>
            You’ve requested a session with{" "}
            {requestedMentors
              .map((id) => mentors.find((mentor) => mentor.id === id)?.name)
              .filter(Boolean)
              .join(", ")}
            .
          </p>
        </section>
      )}

      {selectedMentor && (
        <div
          className="mentorship-modal-overlay"
          onClick={() => setSelectedMentor(null)}
        >
          <div
            className="mentorship-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mentorship-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="mentorship-modal-close"
              onClick={() => setSelectedMentor(null)}
              aria-label="Close dialog"
            >
              ×
            </button>

            <div
              className={`mentor-avatar modal-avatar ${selectedMentor.color}`}
            >
              {selectedMentor.initials}
            </div>

            <h2 id="mentorship-modal-title">
              Request a session with {selectedMentor.name}
            </h2>
            <p>
              Send a request to connect with {selectedMentor.name} for
              mentorship and guidance.
            </p>

            <div className="mentorship-modal-actions">
              <button
                className="mentorship-cancel-button"
                onClick={() => setSelectedMentor(null)}
              >
                Cancel
              </button>
              <button
                className="mentorship-confirm-button"
                onClick={() => handleRequestSession(selectedMentor)}
              >
                Confirm Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Mentorship;