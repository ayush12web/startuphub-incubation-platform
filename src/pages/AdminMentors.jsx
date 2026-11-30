import React, { useState } from "react";
import "./AdminMentors.css";

const initialMentors = [
  {
    id: 1,
    name: "Dr. Meera Kapoor",
    email: "meera.kapoor@example.com",
    expertise: "Healthcare & Biotech",
    experience: "12 years",
    status: "Active",
  },
  {
    id: 2,
    name: "Rahul Verma",
    email: "rahul.verma@example.com",
    expertise: "Technology & AI",
    experience: "8 years",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Nair",
    email: "priya.nair@example.com",
    expertise: "Marketing & Branding",
    experience: "6 years",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Amit Chatterjee",
    email: "amit.chatterjee@example.com",
    expertise: "Finance & Investment",
    experience: "10 years",
    status: "Active",
  },
  {
    id: 5,
    name: "Sana Khan",
    email: "sana.khan@example.com",
    expertise: "Product & UX Design",
    experience: "5 years",
    status: "Inactive",
  },
];

function AdminMentors() {
  const [mentors, setMentors] = useState(initialMentors);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredMentors = mentors.filter((mentor) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      mentor.name.toLowerCase().includes(search) ||
      mentor.email.toLowerCase().includes(search) ||
      mentor.expertise.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || mentor.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const toggleMentorStatus = (mentorId) => {
    setMentors((currentMentors) =>
      currentMentors.map((mentor) =>
        mentor.id === mentorId
          ? {
              ...mentor,
              status: mentor.status === "Active" ? "Inactive" : "Active",
            }
          : mentor
      )
    );
  };

  const activeCount = mentors.filter(
    (mentor) => mentor.status === "Active"
  ).length;

  const inactiveCount = mentors.filter(
    (mentor) => mentor.status === "Inactive"
  ).length;

  return (
    <div className="admin-mentors-page">
      <header className="admin-mentors-header">
        <div>
          <p className="admin-mentors-eyebrow">STARTUPHUB / ADMIN</p>
          <h1>Mentor Management</h1>
          <p className="admin-mentors-subtitle">
            View and manage mentors registered on StartupHub.
          </p>
        </div>

        <div className="admin-mentors-total">
          <span>Total Mentors</span>
          <strong>{mentors.length}</strong>
        </div>
      </header>

      <section className="admin-mentors-stats">
        <div className="admin-mentors-stat-card">
          <span className="admin-mentors-stat-label">All Mentors</span>
          <strong>{mentors.length}</strong>
          <span className="admin-mentors-stat-note">Registered mentors</span>
        </div>

        <div className="admin-mentors-stat-card">
          <span className="admin-mentors-stat-label">Active</span>
          <strong>{activeCount}</strong>
          <span className="admin-mentors-stat-note">Currently active</span>
        </div>

        <div className="admin-mentors-stat-card">
          <span className="admin-mentors-stat-label">Inactive</span>
          <strong>{inactiveCount}</strong>
          <span className="admin-mentors-stat-note">Currently inactive</span>
        </div>
      </section>

      <section className="admin-mentors-panel">
        <div className="admin-mentors-panel-heading">
          <div>
            <h2>Registered Mentors</h2>
            <p>Search by name, email, or area of expertise.</p>
          </div>
        </div>

        <div className="admin-mentors-controls">
          <div className="admin-mentors-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="text"
              placeholder="Search mentors or expertise..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter mentors by status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="admin-mentors-table-wrapper">
          <table className="admin-mentors-table">
            <thead>
              <tr>
                <th>Mentor</th>
                <th>Expertise</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredMentors.map((mentor) => (
                <tr key={mentor.id}>
                  <td>
                    <div className="admin-mentors-user-cell">
                      <div className="admin-mentors-avatar">
                        {mentor.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{mentor.name}</strong>
                        <span>{mentor.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{mentor.expertise}</td>
                  <td>{mentor.experience}</td>

                  <td>
                    <span
                      className={`admin-mentors-status ${mentor.status.toLowerCase()}`}
                    >
                      {mentor.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className={`admin-mentors-toggle ${
                        mentor.status === "Active" ? "deactivate" : "activate"
                      }`}
                      onClick={() => toggleMentorStatus(mentor.id)}
                    >
                      {mentor.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredMentors.length === 0 && (
                <tr>
                  <td colSpan="5" className="admin-mentors-empty">
                    No mentors match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="admin-mentors-demo-note">
          Demo data only: status changes are temporary and reset when the page
          reloads. This page is not connected to a database yet.
        </p>
      </section>
    </div>
  );
}

export default AdminMentors;