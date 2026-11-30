
import React, { useMemo, useState } from "react";
import "./MentorshipManagement.css";

const initialMentors = [
  {
    id: "MEN-1001",
    name: "Dr. Rahul Mehta",
    email: "rahul.mehta@example.com",
    expertise: "Business Strategy",
    experience: "12 years",
    startups: ["EcoLoop", "FarmFlow"],
    sessions: 24,
    status: "Active",
    availability: "Available",
  },
  {
    id: "MEN-1002",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    expertise: "Marketing & Branding",
    experience: "8 years",
    startups: ["SkillBridge"],
    sessions: 18,
    status: "Active",
    availability: "Available",
  },
  {
    id: "MEN-1003",
    name: "Amit Verma",
    email: "amit.verma@example.com",
    expertise: "Technology & AI",
    experience: "10 years",
    startups: ["MediSync AI", "GridZen"],
    sessions: 21,
    status: "Active",
    availability: "Busy",
  },
  {
    id: "MEN-1004",
    name: "Neha Kapoor",
    email: "neha.kapoor@example.com",
    expertise: "Finance & Funding",
    experience: "9 years",
    startups: ["StyleNest"],
    sessions: 15,
    status: "Inactive",
    availability: "Unavailable",
  },
  {
    id: "MEN-1005",
    name: "Sanjay Rao",
    email: "sanjay.rao@example.com",
    expertise: "Product Development",
    experience: "7 years",
    startups: ["EcoLoop"],
    sessions: 12,
    status: "Active",
    availability: "Available",
  },
];

function MentorBadge({ status }) {
  return (
    <span className={`mm-badge mm-badge-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

export default function MentorshipManagement() {
  const [mentors, setMentors] = useState(initialMentors);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedMentor, setSelectedMentor] = useState(null);

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const term = search.toLowerCase();

      const matchesSearch =
        mentor.name.toLowerCase().includes(term) ||
        mentor.email.toLowerCase().includes(term) ||
        mentor.id.toLowerCase().includes(term) ||
        mentor.expertise.toLowerCase().includes(term) ||
        mentor.startups.some((startup) =>
          startup.toLowerCase().includes(term)
        );

      const matchesStatus =
        statusFilter === "All Statuses" ||
        mentor.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [mentors, search, statusFilter]);

  const activeCount = mentors.filter(
    (mentor) => mentor.status === "Active"
  ).length;

  const inactiveCount = mentors.filter(
    (mentor) => mentor.status === "Inactive"
  ).length;

  const totalSessions = mentors.reduce(
    (sum, mentor) => sum + mentor.sessions,
    0
  );

  const totalAssignments = mentors.reduce(
    (sum, mentor) => sum + mentor.startups.length,
    0
  );

  const updateMentor = (id, changes) => {
    setMentors((previous) =>
      previous.map((mentor) =>
        mentor.id === id ? { ...mentor, ...changes } : mentor
      )
    );

    setSelectedMentor((previous) =>
      previous?.id === id
        ? { ...previous, ...changes }
        : previous
    );
  };

  return (
    <div className="mm-page">
      <div className="mm-heading">
        <div>
          <span className="mm-eyebrow">MENTORSHIP CENTRE</span>
          <h1>Mentorship Management</h1>
          <p>Manage mentors, startup assignments and mentorship activity.</p>
        </div>
      </div>

      <div className="mm-stats">
        <div className="mm-stat-card">
          <span>Total Mentors</span>
          <strong>{mentors.length}</strong>
          <small>Registered mentors</small>
        </div>

        <div className="mm-stat-card">
          <span>Active Mentors</span>
          <strong>{activeCount}</strong>
          <small>Currently participating</small>
        </div>

        <div className="mm-stat-card">
          <span>Inactive Mentors</span>
          <strong>{inactiveCount}</strong>
          <small>Not currently participating</small>
        </div>

        <div className="mm-stat-card">
          <span>Startup Assignments</span>
          <strong>{totalAssignments}</strong>
          <small>Total mentor-startup assignments</small>
        </div>

        <div className="mm-stat-card">
          <span>Sessions Completed</span>
          <strong>{totalSessions}</strong>
          <small>Recorded mentorship sessions</small>
        </div>
      </div>

      <section className="mm-panel">
        <div className="mm-panel-heading">
          <div>
            <h2>Mentor Directory</h2>
            <p>View mentor profiles, expertise and assigned startups.</p>
          </div>

          <span className="mm-total">
            {filteredMentors.length} Mentors
          </span>
        </div>

        <div className="mm-toolbar">
          <div className="mm-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search mentor, expertise or startup..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button
            className="mm-clear"
            onClick={() => {
              setSearch("");
              setStatusFilter("All Statuses");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="mm-table-wrap">
          <table className="mm-table">
            <thead>
              <tr>
                <th>MENTOR</th>
                <th>EXPERTISE</th>
                <th>EXPERIENCE</th>
                <th>ASSIGNED STARTUPS</th>
                <th>SESSIONS</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredMentors.map((mentor) => (
                <tr key={mentor.id}>
                  <td>
                    <div className="mm-mentor-name">{mentor.name}</div>
                    <small>{mentor.email}</small>
                  </td>

                  <td>{mentor.expertise}</td>
                  <td>{mentor.experience}</td>

                  <td>
                    <div className="mm-startup-tags">
                      {mentor.startups.map((startup) => (
                        <span key={startup}>{startup}</span>
                      ))}
                    </div>
                  </td>

                  <td>
                    <strong className="mm-session-count">
                      {mentor.sessions}
                    </strong>
                  </td>

                  <td>
                    <MentorBadge status={mentor.status} />
                  </td>

                  <td>
                    <button
                      className="mm-view"
                      onClick={() => setSelectedMentor({ ...mentor })}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredMentors.length === 0 && (
                <tr>
                  <td colSpan="7" className="mm-empty">
                    No mentors found. Try another search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mm-activity-panel">
        <div className="mm-activity-heading">
          <div>
            <h2>Mentorship Overview</h2>
            <p>Current mentor availability at a glance.</p>
          </div>
        </div>

        <div className="mm-availability-grid">
          {mentors.map((mentor) => (
            <div className="mm-availability-card" key={mentor.id}>
              <div className="mm-avatar">
                {mentor.name
                  .split(" ")
                  .filter((part) => !["Dr."].includes(part))
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div className="mm-availability-info">
                <strong>{mentor.name}</strong>
                <span>{mentor.expertise}</span>
              </div>

              <span
                className={`mm-availability mm-availability-${mentor.availability
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {mentor.availability}
              </span>
            </div>
          ))}
        </div>
      </section>

      {selectedMentor && (
        <div
          className="mm-modal-backdrop"
          onClick={() => setSelectedMentor(null)}
        >
          <div
            className="mm-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="mm-modal-close"
              onClick={() => setSelectedMentor(null)}
            >
              ×
            </button>

            <span className="mm-eyebrow">MENTOR PROFILE</span>
            <h2>{selectedMentor.name}</h2>
            <p className="mm-modal-subtitle">{selectedMentor.id}</p>

            <div className="mm-details-grid">
              <div>
                <small>Email Address</small>
                <strong>{selectedMentor.email}</strong>
              </div>

              <div>
                <small>Area of Expertise</small>
                <strong>{selectedMentor.expertise}</strong>
              </div>

              <div>
                <small>Experience</small>
                <strong>{selectedMentor.experience}</strong>
              </div>

              <div>
                <small>Sessions Completed</small>
                <strong>{selectedMentor.sessions}</strong>
              </div>
            </div>

            <h3 className="mm-section-title">Assigned Startups</h3>

            <div className="mm-assigned-list">
              {selectedMentor.startups.length > 0 ? (
                selectedMentor.startups.map((startup) => (
                  <span key={startup}>{startup}</span>
                ))
              ) : (
                <p>No startups assigned yet.</p>
              )}
            </div>

            <div className="mm-edit-fields">
              <div>
                <label htmlFor="mm-status">Mentor Status</label>
                <select
                  id="mm-status"
                  value={selectedMentor.status}
                  onChange={(event) =>
                    updateMentor(selectedMentor.id, {
                      status: event.target.value,
                    })
                  }
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div>
                <label htmlFor="mm-availability">Availability</label>
                <select
                  id="mm-availability"
                  value={selectedMentor.availability}
                  onChange={(event) =>
                    updateMentor(selectedMentor.id, {
                      availability: event.target.value,
                    })
                  }
                >
                  <option>Available</option>
                  <option>Busy</option>
                  <option>Unavailable</option>
                </select>
              </div>
            </div>

            <div className="mm-modal-footer">
              <button
                className="mm-done"
                onClick={() => setSelectedMentor(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
