
import React, { useState } from "react";
import "./MentorMentorshipSessions.css";

const initialSessions = [
  {
    id: 1,
    startup: "EcoLoop",
    founder: "Ananya Rao",
    topic: "Business Model Discussion",
    date: "2026-12-06",
    time: "10:00",
    type: "Video Call",
    status: "Upcoming",
    link: "https://meet.google.com/",
  },
  {
    id: 2,
    startup: "MediSync AI",
    founder: "Arjun Mehta",
    topic: "Product Development Guidance",
    date: "2026-12-07",
    time: "12:00",
    type: "Video Call",
    status: "Upcoming",
    link: "https://meet.google.com/",
  },
  {
    id: 3,
    startup: "FarmFlow",
    founder: "Rohan Patel",
    topic: "Market Research Strategy",
    date: "2026-12-02",
    time: "15:00",
    type: "In Person",
    status: "Completed",
    link: "",
  },
  {
    id: 4,
    startup: "SkillBridge",
    founder: "Ishita Verma",
    topic: "Pitch Preparation",
    date: "2026-11-28",
    time: "11:00",
    type: "Video Call",
    status: "Completed",
    link: "https://meet.google.com/",
  },
];

function MentorMentorshipSessions() {
  const [sessions, setSessions] = useState(initialSessions);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  const [formData, setFormData] = useState({
    startup: "EcoLoop",
    founder: "Ananya Rao",
    topic: "",
    date: "",
    time: "",
    type: "Video Call",
    link: "",
  });

  const filteredSessions = sessions.filter((session) => {
    const matchesSearch =
      session.startup.toLowerCase().includes(search.toLowerCase()) ||
      session.founder.toLowerCase().includes(search.toLowerCase()) ||
      session.topic.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || session.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateForm = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const scheduleSession = (e) => {
    e.preventDefault();

    const newSession = {
      ...formData,
      id: Date.now(),
      status: "Upcoming",
    };

    setSessions((previous) => [newSession, ...previous]);
    setShowForm(false);

    setFormData({
      startup: "EcoLoop",
      founder: "Ananya Rao",
      topic: "",
      date: "",
      time: "",
      type: "Video Call",
      link: "",
    });

    alert("Mentorship session scheduled successfully!");
  };

  const updateStatus = (id, status) => {
    setSessions((previous) =>
      previous.map((session) =>
        session.id === id ? { ...session, status } : session
      )
    );

    setSelectedSession(null);
  };

  const formatDate = (date) => {
    if (!date) return "Not set";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const upcomingCount = sessions.filter(
    (session) => session.status === "Upcoming"
  ).length;

  const completedCount = sessions.filter(
    (session) => session.status === "Completed"
  ).length;

  const cancelledCount = sessions.filter(
    (session) => session.status === "Cancelled"
  ).length;

  return (
    <div className="mms-page">
      <div className="mms-heading">
        <div>
          <span className="mms-eyebrow">MENTOR WORKSPACE</span>
          <h1>Mentorship Sessions</h1>
          <p>Manage your meetings and guide startups on their journey.</p>
        </div>

        <button
          className="mms-primary-btn"
          onClick={() => setShowForm(true)}
        >
          + Schedule Session
        </button>
      </div>

      <div className="mms-stats">
        <div className="mms-stat-card">
          <span>Total Sessions</span>
          <h2>{sessions.length}</h2>
          <small>All scheduled sessions</small>
        </div>

        <div className="mms-stat-card">
          <span>Upcoming</span>
          <h2>{upcomingCount}</h2>
          <small>Sessions to attend</small>
        </div>

        <div className="mms-stat-card">
          <span>Completed</span>
          <h2>{completedCount}</h2>
          <small>Successfully completed</small>
        </div>

        <div className="mms-stat-card">
          <span>Cancelled</span>
          <h2>{cancelledCount}</h2>
          <small>Cancelled sessions</small>
        </div>
      </div>

      <div className="mms-content-card">
        <div className="mms-content-heading">
          <div>
            <h2>All Mentorship Sessions</h2>
            <p>View and manage your scheduled mentorship meetings.</p>
          </div>
        </div>

        <div className="mms-toolbar">
          <input
            type="text"
            placeholder="Search startup, founder or topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Sessions</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="mms-table-wrapper">
          <table className="mms-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Session Topic</th>
                <th>Date</th>
                <th>Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSessions.map((session) => (
                <tr key={session.id}>
                  <td>
                    <strong>{session.startup}</strong>
                    <small>{session.founder}</small>
                  </td>
                  <td>{session.topic}</td>
                  <td>{formatDate(session.date)}</td>
                  <td>{session.time}</td>
                  <td>{session.type}</td>
                  <td>
                    <span
                      className={`mms-status ${session.status.toLowerCase()}`}
                    >
                      {session.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="mms-view-btn"
                      onClick={() => setSelectedSession(session)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredSessions.length === 0 && (
                <tr>
                  <td colSpan="7" className="mms-empty">
                    No mentorship sessions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="mms-overlay">
          <div className="mms-modal">
            <div className="mms-modal-heading">
              <div>
                <h2>Schedule a Session</h2>
                <p>Enter the details for your new mentorship meeting.</p>
              </div>

              <button
                className="mms-close"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={scheduleSession}>
              <div className="mms-form-grid">
                <div className="mms-field">
                  <label>Startup</label>
                  <select
                    name="startup"
                    value={formData.startup}
                    onChange={updateForm}
                  >
                    <option>EcoLoop</option>
                    <option>MediSync AI</option>
                    <option>FarmFlow</option>
                    <option>SkillBridge</option>
                    <option>GridZen</option>
                  </select>
                </div>

                <div className="mms-field">
                  <label>Founder Name</label>
                  <input
                    name="founder"
                    value={formData.founder}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mms-field mms-full">
                  <label>Session Topic</label>
                  <input
                    name="topic"
                    placeholder="e.g. Business strategy discussion"
                    value={formData.topic}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mms-field">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    min="2026-12-04"
                    value={formData.date}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mms-field">
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mms-field">
                  <label>Session Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={updateForm}
                  >
                    <option>Video Call</option>
                    <option>In Person</option>
                  </select>
                </div>

                <div className="mms-field">
                  <label>Meeting Link (optional)</label>
                  <input
                    type="url"
                    name="link"
                    placeholder="https://meet.google.com/..."
                    value={formData.link}
                    onChange={updateForm}
                  />
                </div>
              </div>

              <div className="mms-modal-actions">
                <button
                  type="button"
                  className="mms-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="mms-primary-btn">
                  Schedule Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedSession && (
        <div className="mms-overlay">
          <div className="mms-modal mms-details-modal">
            <div className="mms-modal-heading">
              <div>
                <span className="mms-eyebrow">SESSION DETAILS</span>
                <h2>{selectedSession.startup}</h2>
                <p>{selectedSession.topic}</p>
              </div>

              <button
                className="mms-close"
                onClick={() => setSelectedSession(null)}
              >
                ×
              </button>
            </div>

            <div className="mms-details-list">
              <div><span>Founder</span><strong>{selectedSession.founder}</strong></div>
              <div><span>Date</span><strong>{formatDate(selectedSession.date)}</strong></div>
              <div><span>Time</span><strong>{selectedSession.time}</strong></div>
              <div><span>Session Type</span><strong>{selectedSession.type}</strong></div>
              <div><span>Status</span><strong>{selectedSession.status}</strong></div>
            </div>

            {selectedSession.link && (
              <a
                className="mms-meeting-link"
                href={selectedSession.link}
                target="_blank"
                rel="noreferrer"
              >
                Open Meeting Link ↗
              </a>
            )}

            <div className="mms-modal-actions">
              {selectedSession.status === "Upcoming" && (
                <>
                  <button
                    className="mms-cancel-btn"
                    onClick={() =>
                      updateStatus(selectedSession.id, "Cancelled")
                    }
                  >
                    Cancel Session
                  </button>

                  <button
                    className="mms-primary-btn"
                    onClick={() =>
                      updateStatus(selectedSession.id, "Completed")
                    }
                  >
                    Mark as Completed
                  </button>
                </>
              )}

              {selectedSession.status !== "Upcoming" && (
                <button
                  className="mms-cancel-btn"
                  onClick={() => setSelectedSession(null)}
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentorMentorshipSessions;
