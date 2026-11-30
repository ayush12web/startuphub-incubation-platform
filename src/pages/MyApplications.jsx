import { useState } from "react";
import "./MyApplications.css";

const applications = [
  {
    id: "APP-2026-001",
    startup: "EcoLoop",
    category: "Sustainability",
    submitted: "May 18, 2026",
    status: "Under Review",
    description:
      "Smart circular waste management for campuses.",
    updated: "May 22, 2026",
  },
  {
    id: "APP-2026-002",
    startup: "SkillSpring",
    category: "Education",
    submitted: "May 12, 2026",
    status: "Shortlisted",
    description:
      "A peer-learning platform connecting students through practical skills.",
    updated: "May 20, 2026",
  },
  {
    id: "APP-2026-003",
    startup: "MedBridge",
    category: "Healthcare",
    submitted: "May 5, 2026",
    status: "Submitted",
    description:
      "Making basic healthcare guidance and access easier for students.",
    updated: "May 5, 2026",
  },
];

const statusOptions = [
  "All Applications",
  "Submitted",
  "Under Review",
  "Shortlisted",
  "Approved",
  "Rejected",
];

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

export default function MyApplications() {
  const [selectedStatus, setSelectedStatus] = useState("All Applications");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications =
    selectedStatus === "All Applications"
      ? applications
      : applications.filter(
          (application) => application.status === selectedStatus
        );

  if (selectedApplication) {
    return (
      <section className="ma-page">
        <button
          className="ma-back-button"
          onClick={() => setSelectedApplication(null)}
        >
          ← Back to applications
        </button>

        <article className="ma-detail-card">
          <div className="ma-detail-heading">
            <div>
              <p className="ma-eyebrow">APPLICATION DETAILS</p>
              <h1>{selectedApplication.startup}</h1>
              <p className="ma-description">
                {selectedApplication.description}
              </p>
            </div>
            <span
              className={`ma-status ${statusClass(
                selectedApplication.status
              )}`}
            >
              {selectedApplication.status}
            </span>
          </div>

          <div className="ma-detail-grid">
            <div>
              <small>APPLICATION ID</small>
              <strong>{selectedApplication.id}</strong>
            </div>
            <div>
              <small>CATEGORY</small>
              <strong>{selectedApplication.category}</strong>
            </div>
            <div>
              <small>SUBMITTED ON</small>
              <strong>{selectedApplication.submitted}</strong>
            </div>
            <div>
              <small>LAST UPDATED</small>
              <strong>{selectedApplication.updated}</strong>
            </div>
          </div>

          <div className="ma-timeline">
            <h2>Application progress</h2>
            <div className="ma-timeline-item complete">
              <span>✓</span>
              <div>
                <b>Application submitted</b>
                <p>Your application has been received.</p>
              </div>
            </div>
            <div
              className={`ma-timeline-item ${
                selectedApplication.status !== "Submitted" ? "complete" : ""
              }`}
            >
              <span>
                {selectedApplication.status !== "Submitted" ? "✓" : "2"}
              </span>
              <div>
                <b>Initial review</b>
                <p>
                  {selectedApplication.status === "Submitted"
                    ? "Waiting for the review to begin."
                    : "Your application is being reviewed."}
                </p>
              </div>
            </div>
            <div
              className={`ma-timeline-item ${
                ["Shortlisted", "Approved"].includes(
                  selectedApplication.status
                )
                  ? "complete"
                  : ""
              }`}
            >
              <span>
                {["Shortlisted", "Approved"].includes(
                  selectedApplication.status
                )
                  ? "✓"
                  : "3"}
              </span>
              <div>
                <b>Selection decision</b>
                <p>
                  {selectedApplication.status === "Shortlisted"
                    ? "Your application has been shortlisted."
                    : selectedApplication.status === "Approved"
                    ? "Your application has been approved."
                    : "The decision is pending."}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="ma-page">
      <div className="ma-heading">
        <div>
          <p className="ma-eyebrow">YOUR STARTUP JOURNEY</p>
          <h1>My Applications</h1>
          <p className="ma-subtitle">
            Track the applications you’ve submitted to StartupHub.
          </p>
        </div>
        <div className="ma-total">
          <strong>{applications.length}</strong>
          <span>applications</span>
        </div>
      </div>

      <div className="ma-summary">
        <div>
          <span className="ma-summary-icon submitted-icon">▤</span>
          <div>
            <small>Total applications</small>
            <strong>{applications.length}</strong>
          </div>
        </div>
        <div>
          <span className="ma-summary-icon review-icon">◷</span>
          <div>
            <small>Under review</small>
            <strong>
              {applications.filter((app) => app.status === "Under Review").length}
            </strong>
          </div>
        </div>
        <div>
          <span className="ma-summary-icon shortlisted-icon">✓</span>
          <div>
            <small>Shortlisted</small>
            <strong>
              {applications.filter((app) => app.status === "Shortlisted").length}
            </strong>
          </div>
        </div>
      </div>

      <div className="ma-list-panel">
        <div className="ma-list-heading">
          <div>
            <h2>Submitted applications</h2>
            <p>Choose an application to see its status and details.</p>
          </div>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filter applications by status"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {filteredApplications.length > 0 ? (
          <div className="ma-application-list">
            {filteredApplications.map((application) => (
              <article className="ma-application" key={application.id}>
                <div className="ma-startup-mark">
                  {application.startup.slice(0, 2).toUpperCase()}
                </div>

                <div className="ma-application-info">
                  <h3>{application.startup}</h3>
                  <p>{application.category}</p>
                  <small>
                    {application.id} · Submitted {application.submitted}
                  </small>
                </div>

                <span
                  className={`ma-status ${statusClass(application.status)}`}
                >
                  {application.status}
                </span>

                <button
                  className="ma-view-button"
                  onClick={() => setSelectedApplication(application)}
                >
                  View details →
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="ma-empty">
            <span>▤</span>
            <h3>No applications in this status</h3>
            <p>Try selecting another status.</p>
          </div>
        )}
      </div>
    </section>
  );
}