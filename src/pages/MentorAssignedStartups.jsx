
import React, { useMemo, useState } from "react";
import "./MentorAssignedStartups.css";

const assignedStartups = [
  {
    id: 1,
    name: "EcoLoop",
    initials: "EL",
    founder: "Ananya Rao",
    email: "ananya@example.com",
    industry: "CleanTech",
    stage: "MVP",
    status: "Under Review",
    progress: 68,
    score: 88,
    date: "May 24, 2025",
    color: "green",
    description:
      "A sustainable packaging venture focused on reducing single-use plastic through reusable and biodegradable alternatives.",
  },
  {
    id: 2,
    name: "MediSync AI",
    initials: "MA",
    founder: "Arjun Mehta",
    email: "arjun@example.com",
    industry: "HealthTech",
    stage: "Prototype",
    status: "Shortlisted",
    progress: 82,
    score: 92,
    date: "May 22, 2025",
    color: "purple",
    description:
      "A healthcare technology startup working on smarter patient management and AI-assisted healthcare solutions.",
  },
  {
    id: 3,
    name: "FarmFlow",
    initials: "FF",
    founder: "Rohan Patel",
    email: "rohan@example.com",
    industry: "AgriTech",
    stage: "Early Stage",
    status: "Approved",
    progress: 64,
    score: 84,
    date: "May 20, 2025",
    color: "orange",
    description:
      "A digital platform designed to help farmers manage agricultural activities and connect with buyers.",
  },
  {
    id: 4,
    name: "SkillBridge",
    initials: "SB",
    founder: "Ishita Verma",
    email: "ishita@example.com",
    industry: "EdTech",
    stage: "Idea Stage",
    status: "Pending",
    progress: 56,
    score: 76,
    date: "May 18, 2025",
    color: "blue",
    description:
      "An education platform that connects learners with practical skill-building and career development opportunities.",
  },
  {
    id: 5,
    name: "GridZen",
    initials: "GZ",
    founder: "Kabir Shah",
    email: "kabir@example.com",
    industry: "Energy",
    stage: "MVP",
    status: "Rejected",
    progress: 41,
    score: 61,
    date: "May 16, 2025",
    color: "pink",
    description:
      "An early-stage energy venture exploring efficient energy management and monitoring solutions.",
  },
];

function getStatusClass(status) {
  switch (status) {
    case "Approved":
      return "approved";
    case "Shortlisted":
      return "shortlisted";
    case "Under Review":
      return "under-review";
    case "Pending":
      return "pending";
    case "Rejected":
      return "rejected";
    default:
      return "";
  }
}

export default function MentorAssignedStartups() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedStartup, setSelectedStartup] = useState(null);

  const filteredStartups = useMemo(() => {
    return assignedStartups.filter((startup) => {
      const searchText = (
        startup.name +
        startup.founder +
        startup.industry +
        startup.stage
      ).toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All Statuses" ||
        startup.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const averageProgress = Math.round(
    assignedStartups.reduce((total, startup) => total + startup.progress, 0) /
      assignedStartups.length
  );

  return (
    <div className="mas-page">
      <div className="mas-heading">
        <div>
          <span className="mas-eyebrow">MENTOR WORKSPACE</span>
          <h1>Assigned Startups</h1>
          <p>
            Review the ventures under your mentorship and track their
            development.
          </p>
        </div>

        <div className="mas-total-badge">
          <span>🚀</span>
          {assignedStartups.length} Assigned Ventures
        </div>
      </div>

      <div className="mas-summary-grid">
        <article className="mas-summary-card">
          <div className="mas-summary-icon blue">🚀</div>
          <div>
            <span>Total Assigned</span>
            <h2>08</h2>
            <small>Startups in your portfolio</small>
          </div>
        </article>

        <article className="mas-summary-card">
          <div className="mas-summary-icon green">✓</div>
          <div>
            <span>Approved</span>
            <h2>02</h2>
            <small>Successfully approved</small>
          </div>
        </article>

        <article className="mas-summary-card">
          <div className="mas-summary-icon orange">◷</div>
          <div>
            <span>Under Review</span>
            <h2>03</h2>
            <small>Awaiting review or decision</small>
          </div>
        </article>

        <article className="mas-summary-card">
          <div className="mas-summary-icon purple">↗</div>
          <div>
            <span>Average Progress</span>
            <h2>{averageProgress}%</h2>
            <small>Across displayed ventures</small>
          </div>
        </article>
      </div>

      <section className="mas-content-panel">
        <div className="mas-panel-heading">
          <div>
            <h3>Your startup portfolio</h3>
            <p>Startups currently assigned to you</p>
          </div>
          <span className="mas-results-count">
            {filteredStartups.length} results
          </span>
        </div>

        <div className="mas-toolbar">
          <div className="mas-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search startup, founder or industry..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Approved</option>
            <option>Shortlisted</option>
            <option>Under Review</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="mas-table-wrapper">
          <table className="mas-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Founder</th>
                <th>Industry</th>
                <th>Stage</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Score</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredStartups.map((startup) => (
                <tr key={startup.id}>
                  <td>
                    <div className="mas-startup-cell">
                      <span className={`mas-logo ${startup.color}`}>
                        {startup.initials}
                      </span>
                      <b>{startup.name}</b>
                    </div>
                  </td>

                  <td>{startup.founder}</td>
                  <td>{startup.industry}</td>
                  <td>{startup.stage}</td>

                  <td>
                    <span
                      className={`mas-status ${getStatusClass(
                        startup.status
                      )}`}
                    >
                      {startup.status}
                    </span>
                  </td>

                  <td>
                    <div className="mas-progress-cell">
                      <div className="mas-progress-track">
                        <span style={{ width: `${startup.progress}%` }} />
                      </div>
                      <small>{startup.progress}%</small>
                    </div>
                  </td>

                  <td>
                    <b className="mas-score">{startup.score}</b>
                    <span className="mas-score-total">/100</span>
                  </td>

                  <td>
                    <button
                      className="mas-view-button"
                      onClick={() => setSelectedStartup(startup)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStartups.length === 0 && (
            <div className="mas-empty">
              <span>⌕</span>
              <h3>No startups found</h3>
              <p>Try changing your search or status filter.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All Statuses");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {selectedStartup && (
        <div
          className="mas-modal-backdrop"
          onClick={() => setSelectedStartup(null)}
        >
          <section
            className="mas-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="mas-modal-close"
              onClick={() => setSelectedStartup(null)}
            >
              ×
            </button>

            <div className="mas-modal-title">
              <span className={`mas-logo large ${selectedStartup.color}`}>
                {selectedStartup.initials}
              </span>
              <div>
                <h2>{selectedStartup.name}</h2>
                <p>{selectedStartup.industry}</p>
              </div>
            </div>

            <span
              className={`mas-status ${getStatusClass(
                selectedStartup.status
              )}`}
            >
              {selectedStartup.status}
            </span>

            <div className="mas-detail-grid">
              <div>
                <small>Founder</small>
                <b>{selectedStartup.founder}</b>
              </div>
              <div>
                <small>Founder email</small>
                <b>{selectedStartup.email}</b>
              </div>
              <div>
                <small>Development stage</small>
                <b>{selectedStartup.stage}</b>
              </div>
              <div>
                <small>Application date</small>
                <b>{selectedStartup.date}</b>
              </div>
              <div>
                <small>Evaluation score</small>
                <b>{selectedStartup.score}/100</b>
              </div>
              <div>
                <small>Current progress</small>
                <b>{selectedStartup.progress}%</b>
              </div>
            </div>

            <div className="mas-description">
              <h4>About this startup</h4>
              <p>{selectedStartup.description}</p>
            </div>

            <button
              className="mas-modal-done"
              onClick={() => setSelectedStartup(null)}
            >
              Close details
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
