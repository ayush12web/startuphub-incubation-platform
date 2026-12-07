
import React, { useState } from "react";
import "./MentorDashboard.css";
import MentorAssignedStartups from "./MentorAssignedStartups";
import MentorEvaluationReview from "./MentorEvaluationReview";
import MentorMentorshipSessions from "./MentorMentorshipSessions";
import MentorProgressReports from "./MentorProgressReports";
import MentorMessages from "./MentorMessages";
import MentorNotifications from "./MentorNotifications";
import MentorProfile from "./MentorProfile";
const mentorPages = [
  "Dashboard",
  "Assigned Startups",
  "Evaluation & Review",
  "Mentorship Sessions",
  "Progress Reports",
  "Messages",
  "Notifications",
  "My Profile",
];

const startups = [
  {
    name: "EcoLoop",
    founder: "Ananya Rao",
    initials: "EL",
    industry: "CleanTech",
    stage: "MVP",
    progress: 68,
    color: "green",
  },
  {
    name: "MediSync AI",
    founder: "Arjun Mehta",
    initials: "MA",
    industry: "HealthTech",
    stage: "Prototype",
    progress: 82,
    color: "purple",
  },
  {
    name: "FarmFlow",
    founder: "Rohan Patel",
    initials: "FF",
    industry: "AgriTech",
    stage: "Early Stage",
    progress: 64,
    color: "orange",
  },
  {
    name: "SkillBridge",
    founder: "Ishita Verma",
    initials: "SB",
    industry: "EdTech",
    stage: "Idea Stage",
    progress: 56,
    color: "blue",
  },
];

function MentorIcon({ name }) {
  const icons = {
    Dashboard: "▦",
    "Assigned Startups": "🚀",
    "Evaluation & Review": "✎",
    "Mentorship Sessions": "▣",
    "Progress Reports": "↗",
    Messages: "✉",
    Notifications: "♧",
    "My Profile": "◉",
  };

  return <span className="md-nav-icon">{icons[name] || "•"}</span>;
}

function MentorStat({ icon, label, value, note, color }) {
  return (
    <article className="md-stat-card">
      <div className={`md-stat-icon ${color}`}>{icon}</div>
      <div className="md-stat-info">
        <p>{label}</p>
        <h2>{value}</h2>
        <span>{note}</span>
      </div>
      <div className="md-stat-trend">↗</div>
    </article>
  );
}

function MentorHeader({ page, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="md-topbar">
      <div className="md-topbar-title">
        <div>
          <span>Mentor Portal /</span>
          <h3>{page}</h3>
        </div>
      </div>

      <div className="md-topbar-actions">
        <div className="md-search">
          <span>⌕</span>
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="md-notification-button" title="Notifications">
          ♧
          <i />
        </button>

        <div className="md-profile-wrap">
          <button
            className="md-profile-button"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <span className="md-avatar">RS</span>
            <span className="md-profile-details">
              <b>Dr. Rahul Sen</b>
              <small>Industry Mentor</small>
            </span>
            <span className="md-chevron">⌄</span>
          </button>

          {profileOpen && (
            <div className="md-profile-menu">
              <button
                onClick={() => {
                  setProfileOpen(false);
                  onLogout?.();
                }}
              >
                ↪ Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function MentorDashboardHome({ setPage }) {
  return (
    <>
      <div className="md-page-heading">
        <div>
          <span className="md-eyebrow">MENTOR WORKSPACE</span>
          <h1>Welcome back, Dr. Sen</h1>
          <p>
            Guide promising founders, review progress, and shape the next
            generation of ventures.
          </p>
        </div>

        <button
          className="md-primary-button"
          onClick={() => setPage("Mentorship Sessions")}
        >
          + Schedule session
        </button>
      </div>

      <div className="md-stats-grid">
        <MentorStat
          icon="🚀"
          label="Assigned Startups"
          value="08"
          note="+2 from last month"
          color="blue"
        />
        <MentorStat
          icon="▤"
          label="Pending Evaluations"
          value="05"
          note="Due this week"
          color="orange"
        />
        <MentorStat
          icon="▣"
          label="Sessions This Month"
          value="12"
          note="+20% from last month"
          color="purple"
        />
        <MentorStat
          icon="★"
          label="Average Rating"
          value="4.9"
          note="+0.2 from last month"
          color="green"
        />
      </div>

      <div className="md-dashboard-grid">
        <section className="md-panel">
          <div className="md-panel-heading">
            <div>
              <h3>Assigned ventures</h3>
              <p>Startups under your guidance</p>
            </div>
            <button
              className="md-text-button"
              onClick={() => setPage("Assigned Startups")}
            >
              View all →
            </button>
          </div>

          <div className="md-assigned-list">
            {startups.slice(0, 3).map((startup) => (
              <div className="md-assigned-item" key={startup.name}>
                <div className={`md-startup-logo ${startup.color}`}>
                  {startup.initials}
                </div>

                <div className="md-startup-info">
                  <b>{startup.name}</b>
                  <span>
                    {startup.founder} · {startup.stage}
                  </span>
                </div>

                <div className="md-progress-area">
                  <div className="md-progress-track">
                    <span style={{ width: `${startup.progress}%` }} />
                  </div>
                  <small>{startup.progress}%</small>
                </div>

                <span className="md-item-arrow">›</span>
              </div>
            ))}
          </div>
        </section>

        <section className="md-panel">
          <div className="md-panel-heading">
            <div>
              <h3>Today's schedule</h3>
              <p>Tuesday, June 3</p>
            </div>
            <span className="md-calendar-icon">▣</span>
          </div>

          <div className="md-schedule-list">
            <div className="md-schedule-item">
              <time>10:00</time>
              <span className="md-schedule-dot teal" />
              <div>
                <b>EcoLoop product review</b>
                <p>With Ananya Rao · 45 min</p>
                <span className="md-session-tag teal-tag">Video call</span>
              </div>
            </div>

            <div className="md-schedule-item">
              <time>14:30</time>
              <span className="md-schedule-dot purple" />
              <div>
                <b>MediSync evaluation</b>
                <p>Evaluation panel · 60 min</p>
                <span className="md-session-tag purple-tag">
                  Panel review
                </span>
              </div>
            </div>

            <div className="md-schedule-item">
              <time>16:00</time>
              <span className="md-schedule-dot orange" />
              <div>
                <b>Open mentor hours</b>
                <p>Innovation Lab · 60 min</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="md-panel md-evaluation-panel">
        <div className="md-panel-heading">
          <div>
            <h3>Evaluations awaiting review</h3>
            <p>Complete scoring before the respective deadlines</p>
          </div>

          <button
            className="md-text-button"
            onClick={() => setPage("Evaluation & Review")}
          >
            Open evaluation center →
          </button>
        </div>

        <div className="md-table-wrapper">
          <table className="md-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Application</th>
                <th>Industry</th>
                <th>Stage</th>
                <th>Status</th>
                <th>Score</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {startups.slice(0, 4).map((startup, index) => (
                <tr key={startup.name}>
                  <td>
                    <div className="md-table-startup">
                      <span className={`md-startup-logo small ${startup.color}`}>
                        {startup.initials}
                      </span>
                      <div>
                        <b>{startup.name}</b>
                        <small>{startup.founder}</small>
                      </div>
                    </div>
                  </td>
                  <td>APP-25-{1048 - index * 7}</td>
                  <td>{startup.industry}</td>
                  <td>{startup.stage}</td>
                  <td>
                    <span
                      className={`md-status ${
                        index === 1 ? "shortlisted" : "review"
                      }`}
                    >
                      {index === 1 ? "Shortlisted" : "Under Review"}
                    </span>
                  </td>
                  <td>
                    <b>{[88, 92, 84, 76][index]}</b>
                    <span className="md-score-total">/100</span>
                  </td>
                  <td>
                    <button
                      className="md-row-action"
                      onClick={() => setPage("Evaluation & Review")}
                    >
                      →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function MentorPlaceholder({ page }) {
  const descriptions = {
    "Assigned Startups":
      "View and manage the startups assigned to you as a mentor.",
    "Evaluation & Review":
      "Review startup applications, provide scores, and share feedback.",
    "Mentorship Sessions":
      "Schedule meetings and manage your upcoming mentorship sessions.",
    "Progress Reports":
      "Track startup milestones, progress, and development reports.",
    Messages:
      "Communicate with founders and respond to their questions.",
    Notifications:
      "Stay updated with important announcements and platform activity.",
    "My Profile":
      "View and update your mentor profile and professional information.",
  };

  return (
    <div className="md-placeholder">
      <div className="md-placeholder-icon">✦</div>
      <span className="md-eyebrow">MENTOR WORKSPACE</span>
      <h1>{page}</h1>
      <p>{descriptions[page]}</p>
      <div className="md-placeholder-note">
        This section will be developed in the next step.
      </div>
    </div>
  );
}

export default function MentorDashboard({ onLogout }) {
  const [page, setPage] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="mentor-dashboard">
      {mobileMenu && (
        <div
          className="md-mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className={`md-sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="md-brand">
          <span className="md-brand-mark">🚀</span>
          <span>
            Startup<span>Hub</span>
          </span>
        </div>

        <button
          className="md-mobile-close"
          onClick={() => setMobileMenu(false)}
        >
          ×
        </button>

        <div className="md-workspace-label">MENTOR WORKSPACE</div>

        <nav className="md-navigation">
          {mentorPages.map((item) => (
            <button
              key={item}
              className={page === item ? "active" : ""}
              onClick={() => {
                setPage(item);
                setMobileMenu(false);
              }}
            >
              <MentorIcon name={item} />
              <span>{item}</span>
              {item === "Notifications" && (
                <i className="md-nav-count">3</i>
              )}
            </button>
          ))}
        </nav>

        <div className="md-sidebar-bottom">
          <div className="md-sidebar-user">
            <span className="md-avatar">RS</span>
            <div>
              <b>Dr. Rahul Sen</b>
              <small>Industry Mentor</small>
            </div>
          </div>
          <button
            className="md-sidebar-logout"
            onClick={() => onLogout?.()}
          >
            ↪ Sign out
          </button>
        </div>
      </aside>

      <div className="md-main">
        <div className="md-mobile-heading">
          <button onClick={() => setMobileMenu(true)}>☰</button>
          <b>StartupHub</b>
        </div>

        <MentorHeader page={page} onLogout={onLogout} />

        <main className="md-content">
 {page === "Dashboard" ? (
  <MentorDashboardHome setPage={setPage} />
) : page === "Assigned Startups" ? (
  <MentorAssignedStartups />
) : page === "Evaluation & Review" ? (
  <MentorEvaluationReview />
) : page === "Mentorship Sessions" ? (
  <MentorMentorshipSessions />
) : page === "Progress Reports" ? (
  <MentorProgressReports />
) : page === "Messages" ? (
  <MentorMessages />
) : page === "Notifications" ? (
  <MentorNotifications />
) : page === "My Profile" ?(
    <MentorProfile />
):(
  <MentorPlaceholder page={page} />
)}
        </main>
      </div>
    </div>
  );
}
