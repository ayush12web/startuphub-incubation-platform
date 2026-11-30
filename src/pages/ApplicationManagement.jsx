
import React, { useMemo, useState } from "react";
import "./ApplicationManagement.css";

const initialApplications = [
  {
    id: "APP-1001",
    startup: "EcoLoop",
    founder: "Ananya Rao",
    email: "ananya@example.com",
    category: "CleanTech",
    submitted: "Nov 26, 2026",
    status: "Under Review",
    stage: "MVP",
  },
  {
    id: "APP-1002",
    startup: "MediSync AI",
    founder: "Arjun Mehta",
    email: "arjun@example.com",
    category: "HealthTech",
    submitted: "Nov 25, 2026",
    status: "Approved",
    stage: "Prototype",
  },
  {
    id: "APP-1003",
    startup: "FarmFlow",
    founder: "Rohan Patel",
    email: "rohan@example.com",
    category: "AgriTech",
    submitted: "Nov 24, 2026",
    status: "Pending",
    stage: "Early Stage",
  },
  {
    id: "APP-1004",
    startup: "SkillBridge",
    founder: "Ishita Verma",
    email: "ishita@example.com",
    category: "EdTech",
    submitted: "Nov 23, 2026",
    status: "Rejected",
    stage: "Idea Stage",
  },
  {
    id: "APP-1005",
    startup: "GridZen",
    founder: "Kabir Shah",
    email: "kabir@example.com",
    category: "Energy",
    submitted: "Nov 22, 2026",
    status: "Under Review",
    stage: "MVP",
  },
  {
    id: "APP-1006",
    startup: "StyleNest",
    founder: "Meera Kapoor",
    email: "meera@example.com",
    category: "E-commerce",
    submitted: "Nov 21, 2026",
    status: "Pending",
    stage: "Prototype",
  },
];

function StatusBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");

  return (
    <span className={`am-status am-status-${className}`}>
      {status}
    </span>
  );
}

export default function ApplicationManagement() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        application.id.toLowerCase().includes(searchText) ||
        application.startup.toLowerCase().includes(searchText) ||
        application.founder.toLowerCase().includes(searchText) ||
        application.email.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const updateStatus = (id, newStatus) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    );

    setSelectedApplication((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;

  const reviewCount = applications.filter(
    (application) => application.status === "Under Review"
  ).length;

  const approvedCount = applications.filter(
    (application) => application.status === "Approved"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  return (
    <div className="am-page">
      <div className="am-heading">
        <div>
          <span className="am-eyebrow">APPLICATION CONTROL</span>
          <h1>Application Management</h1>
          <p>Review, track and manage startup applications.</p>
        </div>
      </div>

      <div className="am-stats">
        <div className="am-stat-card">
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
          <small>All submitted applications</small>
        </div>

        <div className="am-stat-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
          <small>Awaiting initial review</small>
        </div>

        <div className="am-stat-card">
          <span>Under Review</span>
          <strong>{reviewCount}</strong>
          <small>Currently being reviewed</small>
        </div>

        <div className="am-stat-card">
          <span>Approved</span>
          <strong>{approvedCount}</strong>
          <small>Successfully approved</small>
        </div>

        <div className="am-stat-card">
          <span>Rejected</span>
          <strong>{rejectedCount}</strong>
          <small>Not approved</small>
        </div>
      </div>

      <section className="am-panel">
        <div className="am-panel-heading">
          <div>
            <h2>Submitted Applications</h2>
            <p>View and manage applications received from founders.</p>
          </div>

          <span className="am-total">
            {filteredApplications.length} Applications
          </span>
        </div>

        <div className="am-toolbar">
          <div className="am-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search ID, startup or founder..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Under Review</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>

          <button
            className="am-clear"
            onClick={() => {
              setSearch("");
              setStatusFilter("All Statuses");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="am-table-wrap">
          <table className="am-table">
            <thead>
              <tr>
                <th>APPLICATION ID</th>
                <th>STARTUP / FOUNDER</th>
                <th>CATEGORY</th>
                <th>SUBMITTED ON</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <strong className="am-id">{application.id}</strong>
                  </td>

                  <td>
                    <div className="am-startup-name">
                      {application.startup}
                    </div>
                    <small>{application.founder}</small>
                  </td>

                  <td>{application.category}</td>
                  <td>{application.submitted}</td>

                  <td>
                    <StatusBadge status={application.status} />
                  </td>

                  <td>
                    <button
                      className="am-view"
                      onClick={() => setSelectedApplication(application)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan="6" className="am-empty">
                    No applications found. Try another search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedApplication && (
        <div
          className="am-modal-backdrop"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="am-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="am-modal-close"
              onClick={() => setSelectedApplication(null)}
            >
              ×
            </button>

            <span className="am-eyebrow">APPLICATION DETAILS</span>
            <h2>{selectedApplication.startup}</h2>
            <p className="am-modal-subtitle">
              {selectedApplication.id}
            </p>

            <div className="am-details-grid">
              <div>
                <small>Founder</small>
                <strong>{selectedApplication.founder}</strong>
              </div>

              <div>
                <small>Email</small>
                <strong>{selectedApplication.email}</strong>
              </div>

              <div>
                <small>Category</small>
                <strong>{selectedApplication.category}</strong>
              </div>

              <div>
                <small>Startup Stage</small>
                <strong>{selectedApplication.stage}</strong>
              </div>

              <div>
                <small>Submitted On</small>
                <strong>{selectedApplication.submitted}</strong>
              </div>

              <div>
                <small>Current Status</small>
                <StatusBadge status={selectedApplication.status} />
              </div>
            </div>

            <div className="am-modal-actions">
              <button
                className="am-reject"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Rejected")
                }
              >
                Reject
              </button>

              <button
                className="am-review"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Under Review")
                }
              >
                Under Review
              </button>

              <button
                className="am-approve"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Approved")
                }
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
