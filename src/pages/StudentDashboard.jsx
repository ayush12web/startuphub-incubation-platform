import { useState } from "react";
import "./StudentDashboard.css";
import RegisterStartup from "./RegisterStartup";
import ExploreStartups from "./ExploreStartups";
import MyProfile from "./MyProfile";
import MyApplications from "./MyApplications";
import ApplicationTracking from "./ApplicationTracking";
import MyDocuments from "./MyDocuments";
import Mentorship from "./Mentorship";
import Notifications from "./Notifications";
import HelpSupport from "./HelpSupport";
import AdminDashboard from "./AdminDashboard";
const navigation = [
  ["Dashboard", "▦"],
  ["My Profile", "♙"],
  ["Explore Startups", "🚀"],
  ["Register a Startup", "+"],
  ["My Applications", "▤"],
  ["Application Tracking", "↗"],
  ["My Documents", "▱"],
  ["Mentorship", "♧"],
  ["Notifications", "♢"],
  ["Help & Support", "?"],
];

function Icon({ children }) {
  return <span className="sd-icon">{children}</span>;
}

function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <aside className="sd-sidebar">
      <div className="sd-brand">
        <span className="sd-brand-mark">🚀</span>
        Startup<span>Hub</span>
      </div>

      <p className="sd-workspace-label">STUDENT WORKSPACE</p>

      <nav className="sd-nav">
        {navigation.map(([label, icon]) => (
          <button
            key={label}
            className={active === label ? "active" : ""}
            onClick={() => onNavigate(label)}
          >
            <Icon>{icon}</Icon>
            <span>{label}</span>
            {label === "Notifications" && <i>3</i>}
          </button>
        ))}
      </nav>

      <div className="sd-sidebar-cta">
        <span>✦</span>
        <b>Have a bold idea?</b>
        <p>Turn it into your next venture.</p>
        <button onClick={() => onNavigate("Register a Startup")}>
          Start registering
        </button>
      </div>

      <button className="sd-settings" onClick={onLogout}>
        <Icon>⚙</Icon>
        Sign out
      </button>
    </aside>
  );
}

function Topbar({ page, onLogout }) {
  return (
    <header className="sd-topbar">
      <div className="sd-top-title">
        <small>Founder Portal /</small>
        <b>{page}</b>
      </div>

      <div className="sd-top-actions">
        <div className="sd-search">
          <span>⌕</span>
          <input placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>

        <button className="sd-bell" aria-label="Notifications">
          ♧
        </button>

        <button className="sd-user" onClick={onLogout}>
          <span className="sd-avatar">AS</span>
          <span>
            <b>Aarav Sharma</b>
            <small>Student Founder</small>
          </span>
          <span>⌄</span>
        </button>
      </div>
    </header>
  );
}

function StatCard({ title, value, change, icon, tone }) {
  return (
    <article className="sd-stat-card">
      <div className={`sd-stat-icon ${tone}`}>{icon}</div>
      <div>
        <small>{title}</small>
        <strong>{value}</strong>
        <p>{change}</p>
      </div>
    </article>
  );
}

function ProfileCompletion({ onNavigate }) {
  return (
    <div className="sd-profile-completion">
      <div className="sd-progress-circle">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" className="sd-circle-bg" />
          <circle cx="50" cy="50" r="42" className="sd-circle-progress" />
        </svg>
        <b>78%</b>
      </div>

      <div className="sd-completion-info">
        <b>Profile complete</b>
        <small>
          Add your team expertise to improve your founder profile.
        </small>
        <button onClick={() => onNavigate("My Profile")}>
          Complete profile →
        </button>
      </div>
    </div>
  );
}

function VentureCard() {
  return (
    <section className="sd-panel sd-venture-card">
      <div className="sd-panel-heading">
        <div>
          <h3>Your active venture</h3>
          <p>Latest development progress</p>
        </div>
        <span className="sd-badge green">Incubating</span>
      </div>

      <div className="sd-venture-title">
        <span className="sd-startup-logo">EL</span>
        <div>
          <h2>EcoLoop</h2>
          <p>Smart circular waste management for campuses</p>
        </div>
        <button className="sd-more">•••</button>
      </div>

      <div className="sd-progress-heading">
        <span>Venture progress</span>
        <b>68%</b>
      </div>

      <div className="sd-progress-bar">
        <span />
      </div>

      <div className="sd-milestones">
        <span className="complete">✓ Idea</span>
        <span className="complete">✓ Prototype</span>
        <span className="current">● MVP</span>
        <span>○ Launch</span>
      </div>

      <div className="sd-next-milestone">
        <span className="sd-award">♜</span>
        <div>
          <small>NEXT MILESTONE</small>
          <b>Complete pilot validation</b>
          <p>Due June 12 · 3 tasks remaining</p>
        </div>
        <button>View roadmap →</button>
      </div>
    </section>
  );
}

const events = [
  {
    date: "04",
    month: "JUN",
    title: "Pitch Perfect Workshop",
    meta: "10:00 AM · Innovation Lab",
    tone: "purple",
  },
  {
    date: "09",
    month: "JUN",
    title: "Mentor Review Session",
    meta: "2:30 PM · Online",
    tone: "teal",
  },
  {
    date: "12",
    month: "JUN",
    title: "Pilot Report Deadline",
    meta: "11:59 PM · Submission",
    tone: "orange",
  },
];

function UpcomingEvents() {
  return (
    <section className="sd-panel sd-upcoming">
      <div className="sd-panel-heading">
        <div>
          <h3>Upcoming</h3>
          <p>Events and important deadlines</p>
        </div>
        <button className="sd-text-button">Calendar</button>
      </div>

      <div className="sd-event-list">
        {events.map((event) => (
          <div className="sd-event" key={event.title}>
            <div className={`sd-event-date ${event.tone}`}>
              <b>{event.date}</b>
              <small>{event.month}</small>
            </div>
            <div>
              <b>{event.title}</b>
              <p>{event.meta}</p>
            </div>
            <span>›</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const updates = [
  {
    icon: "✓",
    title: "Application shortlisted",
    copy: "EcoLoop advanced to the evaluation round.",
    time: "2 hours ago",
    tone: "green",
  },
  {
    icon: "♧",
    title: "Mentor assigned",
    copy: "Dr. Maya Iyer is now your lead mentor.",
    time: "Yesterday",
    tone: "purple",
  },
  {
    icon: "▦",
    title: "Workshop reminder",
    copy: "Pitch Perfect starts in 3 days.",
    time: "2 days ago",
    tone: "orange",
  },
];

function RecentUpdates({ onNavigate }) {
  return (
    <section className="sd-panel sd-updates">
      <div className="sd-panel-heading">
        <div>
          <h3>Recent updates</h3>
          <p>Stay on top of your startup journey</p>
        </div>
        <button
          className="sd-text-button"
          onClick={() => onNavigate("Notifications")}
        >
          View all →
        </button>
      </div>

      <div className="sd-update-grid">
        {updates.map((item) => (
          <article className="sd-update" key={item.title}>
            <span className={`sd-update-icon ${item.tone}`}>
              {item.icon}
            </span>
            <div>
              <b>{item.title}</b>
              <p>{item.copy}</p>
              <small>{item.time}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OtherPage({ page }) {
  return (
    <section className="sd-panel sd-placeholder">
      <span>✦</span>
      <h2>{page}</h2>
      <p>This section will be developed in our next milestone.</p>
    </section>
  );
}

export default function StudentDashboard({ onLogout }) {
  const [page, setPage] = useState("Dashboard");

  return (
    <div className="sd-app">
      <Sidebar
        active={page}
        onNavigate={setPage}
        onLogout={onLogout}
      />

      <div className="sd-main">
        <Topbar page={page} onLogout={onLogout} />

        <main className="sd-content">
          {page === "Dashboard" ? (
            <>
              <section className="sd-hero">
                <div className="sd-hero-copy">
                  <span>✦ FOUNDER DASHBOARD</span>
                  <h1>
                    Build something that <em>matters.</em>
                  </h1>
                  <p>
                    Good morning, Aarav. Your venture is gaining
                    momentum — keep going.
                  </p>

                  <div className="sd-hero-buttons">
                    <button
                      className="sd-white-button"
                      onClick={() => setPage("Register a Startup")}
                    >
                      + Register a startup
                    </button>
                    <button
                      className="sd-ghost-button"
                      onClick={() => setPage("Explore Startups")}
                    >
                      Explore ventures →
                    </button>
                  </div>
                </div>

                <ProfileCompletion onNavigate={setPage} />
              </section>

              <section className="sd-stats-grid">
                <StatCard
                  title="Ideas Submitted"
                  value="04"
                  change="+1"
                  icon="✧"
                  tone="blue"
                />
                <StatCard
                  title="Active Startups"
                  value="02"
                  change="+1"
                  icon="🚀"
                  tone="purple"
                />
                <StatCard
                  title="Under Review"
                  value="01"
                  change="On track"
                  icon="◷"
                  tone="orange"
                />
                <StatCard
                  title="Approved"
                  value="01"
                  change="Great work"
                  icon="✓"
                  tone="teal"
                />
              </section>

              <section className="sd-dashboard-grid">
                <VentureCard />
                <UpcomingEvents />
              </section>

              <RecentUpdates onNavigate={setPage} />
            </>
          ) : page === "Register a Startup" ? (
            <RegisterStartup onBack={() => setPage("Dashboard")} />
          ) :  page === "Explore Startups" ? (
            <ExploreStartups />
          ):  page === "My Profile" ?(
             <MyProfile />
          ): page === "My Applications" ?(
             <MyApplications />
          ): page === "Application Tracking" ?(
             <ApplicationTracking />
          ): page === "My Documents" ?(
             <MyDocuments />
          ): page === "Mentorship" ?(
            <Mentorship />
          ): page === "Notifications" ?(
              <Notifications />
          ):  page === "Help & Support" ?(
             <HelpSupport />
          ): page === "Admin Dashboard" ?(
             <AdminDashboard />
          ):(
            <OtherPage page={page} />
          )}
        </main>
      </div>
    </div>
  );
}
