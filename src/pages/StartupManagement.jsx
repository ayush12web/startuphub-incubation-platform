
import React, { useMemo, useState } from "react";
import "./StartupManagement.css";

const initialStartups = [
  {
    id: 1,
    name: "EcoLoop",
    founder: "Ananya Rao",
    email: "ananya@example.com",
    industry: "CleanTech",
    stage: "MVP",
    status: "Under Review",
    date: "May 24, 2025",
    description:
      "A sustainable platform that helps businesses reduce waste and adopt eco-friendly practices.",
  },
  {
    id: 2,
    name: "MediSync AI",
    founder: "Arjun Mehta",
    email: "arjun@example.com",
    industry: "HealthTech",
    stage: "Prototype",
    status: "Shortlisted",
    date: "May 22, 2025",
    description:
      "An AI-powered healthcare platform designed to simplify patient management.",
  },
  {
    id: 3,
    name: "FarmFlow",
    founder: "Rohan Patel",
    email: "rohan@example.com",
    industry: "AgriTech",
    stage: "Early Stage",
    status: "Approved",
    date: "May 20, 2025",
    description:
      "A digital solution connecting farmers with resources, insights and markets.",
  },
  {
    id: 4,
    name: "SkillBridge",
    founder: "Ishita Verma",
    email: "ishita@example.com",
    industry: "EdTech",
    stage: "Idea Stage",
    status: "Pending",
    date: "May 18, 2025",
    description:
      "A learning platform connecting students with practical skills and opportunities.",
  },
  {
    id: 5,
    name: "GridZen",
    founder: "Kabir Shah",
    email: "kabir@example.com",
    industry: "Energy",
    stage: "MVP",
    status: "Rejected",
    date: "May 16, 2025",
    description:
      "A clean energy startup focused on smarter energy monitoring solutions.",
  },
  {
    id: 6,
    name: "StyleNest",
    founder: "Meera Kapoor",
    email: "meera@example.com",
    industry: "E-commerce",
    stage: "Prototype",
    status: "Under Review",
    date: "May 14, 2025",
    description:
      "An online marketplace helping independent fashion brands reach customers.",
  },
];

function StartupManagement() {
  const [startups, setStartups] = useState(initialStartups);
  const [search, setSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedStartup, setSelectedStartup] = useState(null);

  const filteredStartups = useMemo(() => {
    return startups.filter((startup) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        startup.name.toLowerCase().includes(searchText) ||
        startup.founder.toLowerCase().includes(searchText) ||
        startup.email.toLowerCase().includes(searchText);

      const matchesIndustry =
        industryFilter === "All Industries" ||
        startup.industry === industryFilter;

      const matchesStatus =
        statusFilter === "All Statuses" ||
        startup.status === statusFilter;

      return matchesSearch && matchesIndustry && matchesStatus;
    });
  }, [startups, search, industryFilter, statusFilter]);

  const updateStatus = (id, newStatus) => {
    setStartups((current) =>
      current.map((startup) =>
        startup.id === id ? { ...startup, status: newStatus } : startup
      )
    );

    setSelectedStartup((current) =>
      current && current.id === id
        ? { ...current, status: newStatus }
        : current
    );
  };

  const totalStartups = startups.length;
  const approvedCount = startups.filter(
    (startup) => startup.status === "Approved"
  ).length;
  const reviewCount = startups.filter(
    (startup) =>
      startup.status === "Under Review" || startup.status === "Pending"
  ).length;
  const rejectedCount = startups.filter(
    (startup) => startup.status === "Rejected"
  ).length;

  const getStatusClass = (status) =>
    status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="sm-page">
      <div className="sm-heading">
        <div>
          <span className="sm-eyebrow">INCUBATION CELL / MANAGEMENT</span>
          <h1>Startup Management</h1>
          <p>
            Manage registered startups, review their information and track
            their incubation status.
          </p>
        </div>
      </div>

      <section className="sm-stats">
        <article className="sm-stat-card">
          <span className="sm-stat-icon purple">🚀</span>
          <div>
            <small>Total Startups</small>
            <strong>{totalStartups}</strong>
          </div>
        </article>

        <article className="sm-stat-card">
          <span className="sm-stat-icon green">✓</span>
          <div>
            <small>Approved</small>
            <strong>{approvedCount}</strong>
          </div>
        </article>

        <article className="sm-stat-card">
          <span className="sm-stat-icon orange">◷</span>
          <div>
            <small>Pending Review</small>
            <strong>{reviewCount}</strong>
          </div>
        </article>

        <article className="sm-stat-card">
          <span className="sm-stat-icon red">✕</span>
          <div>
            <small>Rejected</small>
            <strong>{rejectedCount}</strong>
          </div>
        </article>
      </section>

      <section className="sm-panel">
        <div className="sm-panel-heading">
          <div>
            <h2>Registered Startups</h2>
            <p>View and manage all startup registrations.</p>
          </div>
          <span className="sm-total-label">
            {filteredStartups.length} results
          </span>
        </div>

        <div className="sm-filters">
          <div className="sm-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search startup or founder..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={industryFilter}
            onChange={(event) => setIndustryFilter(event.target.value)}
          >
            <option>All Industries</option>
            <option>CleanTech</option>
            <option>HealthTech</option>
            <option>AgriTech</option>
            <option>EdTech</option>
            <option>Energy</option>
            <option>E-commerce</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Under Review</option>
            <option>Pending</option>
            <option>Shortlisted</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>

          <button
            type="button"
            className="sm-reset-button"
            onClick={() => {
              setSearch("");
              setIndustryFilter("All Industries");
              setStatusFilter("All Statuses");
            }}
          >
            Clear filters
          </button>
        </div>

        <div className="sm-table-wrap">
          <table className="sm-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Founder</th>
                <th>Industry</th>
                <th>Stage</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStartups.map((startup) => (
                <tr key={startup.id}>
                  <td>
                    <div className="sm-startup-name">
                      <span className="sm-startup-avatar">
                        {startup.name.slice(0, 2).toUpperCase()}
                      </span>
                      <strong>{startup.name}</strong>
                    </div>
                  </td>
                  <td>{startup.founder}</td>
                  <td>{startup.industry}</td>
                  <td>{startup.stage}</td>
                  <td>{startup.date}</td>
                  <td>
                    <span
                      className={`sm-status ${getStatusClass(startup.status)}`}
                    >
                      {startup.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="sm-view-button"
                      onClick={() => setSelectedStartup(startup)}
                    >
                      View details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStartups.length === 0 && (
            <div className="sm-empty">
              <span>⌕</span>
              <h3>No startups found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      {selectedStartup && (
        <div
          className="sm-modal-overlay"
          onClick={() => setSelectedStartup(null)}
        >
          <section
            className="sm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sm-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sm-modal-header">
              <div>
                <span className="sm-eyebrow">STARTUP DETAILS</span>
                <h2 id="sm-modal-title">{selectedStartup.name}</h2>
              </div>
              <button
                type="button"
                className="sm-close-button"
                onClick={() => setSelectedStartup(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="sm-detail-grid">
              <div>
                <small>Founder</small>
                <strong>{selectedStartup.founder}</strong>
              </div>
              <div>
                <small>Email</small>
                <strong>{selectedStartup.email}</strong>
              </div>
              <div>
                <small>Industry</small>
                <strong>{selectedStartup.industry}</strong>
              </div>
              <div>
                <small>Startup Stage</small>
                <strong>{selectedStartup.stage}</strong>
              </div>
              <div>
                <small>Application Date</small>
                <strong>{selectedStartup.date}</strong>
              </div>
              <div>
                <small>Current Status</small>
                <span
                  className={`sm-status ${getStatusClass(selectedStartup.status)}`}
                >
                  {selectedStartup.status}
                </span>
              </div>
            </div>

            <div className="sm-description">
              <small>About the startup</small>
              <p>{selectedStartup.description}</p>
            </div>

            <div className="sm-modal-actions">
              <button
                type="button"
                className="sm-reject-button"
                onClick={() =>
                  updateStatus(selectedStartup.id, "Rejected")
                }
              >
                Reject
              </button>
              <button
                type="button"
                className="sm-review-button"
                onClick={() =>
                  updateStatus(selectedStartup.id, "Under Review")
                }
              >
                Under Review
              </button>
              <button
                type="button"
                className="sm-approve-button"
                onClick={() =>
                  updateStatus(selectedStartup.id, "Approved")
                }
              >
                Approve
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default StartupManagement;
