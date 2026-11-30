import React, { useState } from "react";
import "./AdminDashboard.css";
import AdminUsers from "./AdminUsers";
import StartupManagement from "./StartupManagement";
import ApplicationManagement from "./ApplicationManagement";
import EligibilityScreening from "./EligibilityScreening";
import EvaluationReview from "./EvaluationReview";
import MentorshipManagement from "./MentorshipManagement";
import NotificationsAnnouncements from "./NotificationsAnnouncements";
import ReportsAnalytics from "./ReportsAnalytics";
import RoleManagement from "./RoleManagement";
import AdminSettings from "./AdminSettings";

const adminNavigation = [
  { label: "Dashboard", icon: "grid" },
  { label: "Student Management", icon: "users" },
  { label: "Startup Management", icon: "rocket" },
  { label: "Application Management", icon: "file" },
  { label: "Eligibility & Screening", icon: "shield" },
  { label: "Evaluation & Review", icon: "award" },
  { label: "Mentorship Management", icon: "briefcase" },
  { label: "Notifications & Announcements", icon: "bell" },
  { label: "Reports & Analytics", icon: "chart" },
  { label: "Role Management", icon: "lock" },
  { label: "Settings", icon: "settings" },
];

const startups = [
  {
    name: "EcoLoop",
    founder: "Ananya Rao",
    initials: "EL",
    industry: "CleanTech",
    stage: "MVP",
    status: "Under Review",
    score: 88,
    color: "#28b69a",
    date: "May 24, 2025",
    application: "APP-25-1048",
  },
  {
    name: "MediSync AI",
    founder: "Arjun Mehta",
    initials: "MA",
    industry: "HealthTech",
    stage: "Prototype",
    status: "Shortlisted",
    score: 92,
    color: "#5753d9",
    date: "May 22, 2025",
    application: "APP-25-1041",
  },
  {
    name: "FarmFlow",
    founder: "Rohan Patel",
    initials: "FF",
    industry: "AgriTech",
    stage: "Early Stage",
    status: "Approved",
    score: 84,
    color: "#ea8c37",
    date: "May 20, 2025",
    application: "APP-25-1034",
  },
  {
    name: "SkillBridge",
    founder: "Ishita Verma",
    initials: "SB",
    industry: "EdTech",
    stage: "Idea Stage",
    status: "Pending",
    score: 76,
    color: "#3578e5",
    date: "May 18, 2025",
    application: "APP-25-1027",
  },
  {
    name: "GridZen",
    founder: "Kabir Shah",
    initials: "GZ",
    industry: "Energy",
    stage: "MVP",
    status: "Rejected",
    score: 61,
    color: "#d84b68",
    date: "May 16, 2025",
    application: "APP-25-1020",
  },
];

const chartBars = [34, 48, 42, 68, 58, 76, 72, 88, 79, 93, 86, 98];

function AdminIcon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.8M16 3.2a4 4 0 0 1 0 7.6" />
      </>
    ),
    rocket: (
      <>
        <path d="M14 5c3.5-3.5 6.8-2.8 6.8-2.8S21.5 5.5 18 9l-5 5-5-5 6-4Z" />
        <path d="m9 8-4 1-2 3 5 1M17 10l-1 6-3 2-1-5M7 17c-1.5.3-2.7 1.5-3 3 1.5-.3 2.7-1.5 3-3Z" />
      </>
    ),
    file: (
      <>
        <path d="M6 2h8l4 4v16H6z" />
        <path d="M14 2v5h5M9 13h6M9 17h6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="m8.5 12-2 9 5.5-3 5.5 3-2-9" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20V7" />,
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M14 3h7v18h-7" />
      </>
    ),
    download: <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />,
    trend: <path d="m3 17 6-6 4 4 8-9M15 6h6v6" />,
    arrow: <path d="m9 18 6-6-6-6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  };

  return <svg {...common}>{icons[name] || icons.grid}</svg>;
}

function AdminBrand({ platformName }) {
  const name = platformName?.trim() || "StartupHub";

  return (
    <div className="ad-brand">
      <span className="ad-brand-mark">
        <AdminIcon name="rocket" size={20} />
      </span>
      <span>{name}</span>
    </div>
  );
}

function AdminSidebar({
  activePage,
  setActivePage,
  mobileOpen,
  setMobileOpen,
  platformName,
}) {
  return (
    <>
      {mobileOpen && (
        <button
          className="ad-mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`ad-sidebar ${mobileOpen ? "open" : ""}`}>
        <AdminBrand platformName={platformName} />

        <button
          className="ad-mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <AdminIcon name="close" />
        </button>

        <div className="ad-workspace-label">INCUBATION CELL</div>

        <nav className="ad-navigation">
          {adminNavigation.map((item) => (
            <button
              key={item.label}
              type="button"
              className={activePage === item.label ? "active" : ""}
              onClick={() => {
                setActivePage(item.label);
                setMobileOpen(false);
              }}
            >
              <AdminIcon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="ad-sidebar-bottom">
          <button
            type="button"
            onClick={() => {
              setActivePage("Settings");
              setMobileOpen(false);
            }}
          >
            <AdminIcon name="settings" />
            Account settings
          </button>
        </div>
      </aside>
    </>
  );
}

function AdminTopbar({ activePage, onLogout, onMenu }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="ad-topbar">
      <div className="ad-topbar-title">
        <button
          type="button"
          className="ad-menu-button"
          onClick={onMenu}
          aria-label="Open navigation"
        >
          <AdminIcon name="menu" />
        </button>

        <div>
          <small>Incubation Cell /</small>
          <strong>{activePage}</strong>
        </div>
      </div>

      <div className="ad-topbar-actions">
        <label className="ad-top-search">
          <AdminIcon name="search" size={16} />
          <input placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>

        <button
          type="button"
          className="ad-icon-button ad-notification-button"
          aria-label="Notifications"
          onClick={() => alert("Notifications will be connected in a later step.")}
        >
          <AdminIcon name="bell" />
          <i />
        </button>

        <div className="ad-profile-wrap">
          <button
            type="button"
            className="ad-profile-trigger"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <span className="ad-avatar">NK</span>
            <span className="ad-profile-text">
              <b>Dr. Nisha Kapoor</b>
              <small>Incubation Manager</small>
            </span>
            <AdminIcon name="chevron" size={14} />
          </button>

          {profileOpen && (
            <div className="ad-profile-menu">
              <small>ADMINISTRATOR</small>
              <div className="ad-profile-menu-person">
                <b>Dr. Nisha Kapoor</b>
                <span>Incubation Manager</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onLogout?.();
                }}
              >
                <AdminIcon name="logout" size={16} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function AdminStatCard({ label, value, change, icon, tone = "blue" }) {
  return (
    <article className="ad-stat-card">
      <span className={`ad-stat-icon ${tone}`}>
        <AdminIcon name={icon} size={19} />
      </span>
      <div className="ad-stat-copy">
        <small>{label}</small>
        <strong>{value}</strong>
        <p>
          <b>{change}</b> from last month
        </p>
      </div>
      <span className="ad-mini-trend">
        <AdminIcon name="trend" size={18} />
      </span>
    </article>
  );
}

function AdminPageHeader({ onAddStartup, onExport }) {
  return (
    <div className="ad-page-header">
      <div>
        <span className="ad-eyebrow">OVERVIEW</span>
        <h1>Good morning, Dr. Kapoor</h1>
        <p>Here’s what’s happening across your innovation ecosystem today.</p>
      </div>

      <div className="ad-header-actions">
        <button type="button" className="ad-outline-button" onClick={onExport}>
          <AdminIcon name="download" size={16} />
          Export report
        </button>
        <button type="button" className="ad-primary-button" onClick={onAddStartup}>
          <span>+</span>
          Add startup
        </button>
      </div>
    </div>
  );
}

function AdminMiniBars() {
  return (
    <div className="ad-bar-chart">
      <div className="ad-bars">
        {chartBars.map((height, index) => (
          <span
            key={index}
            style={{
              height: `${height}%`,
              background:
                index === chartBars.length - 1 ? "#5367e8" : undefined,
            }}
          />
        ))}
      </div>
      <div className="ad-chart-axis">
        {["Jun", "Aug", "Oct", "Dec", "Feb", "May"].map((month) => (
          <small key={month}>{month}</small>
        ))}
      </div>
    </div>
  );
}

function AdminDonut() {
  return (
    <div className="ad-donut-wrap">
      <div className="ad-donut">
        <div>
          <b>184</b>
          <small>Total</small>
        </div>
      </div>

      <div className="ad-legend">
        <p>
          <i className="technology" />
          Technology <b>38%</b>
        </p>
        <p>
          <i className="cleantech" />
          CleanTech <b>24%</b>
        </p>
        <p>
          <i className="healthtech" />
          HealthTech <b>21%</b>
        </p>
        <p>
          <i className="others" />
          Others <b>17%</b>
        </p>
      </div>
    </div>
  );
}

function AdminBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`ad-badge ${className}`}>{status}</span>;
}

function AdminStartupTable({ onOpen }) {
  return (
    <div className="ad-table-scroll">
      <table className="ad-startup-table">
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
          {startups.slice(0, 4).map((startup) => (
            <tr key={startup.name}>
              <td>
                <div className="ad-table-person">
                  <span
                    className="ad-startup-logo"
                    style={{
                      background: `${startup.color}18`,
                      color: startup.color,
                    }}
                  >
                    {startup.initials}
                  </span>
                  <span>
                    <b>{startup.name}</b>
                    <small>{startup.founder}</small>
                  </span>
                </div>
              </td>

              <td>
                <span className="ad-mono">{startup.application}</span>
                <small className="ad-table-date">{startup.date}</small>
              </td>

              <td>{startup.industry}</td>
              <td>{startup.stage}</td>
              <td>
                <AdminBadge status={startup.status} />
              </td>
              <td>
                <b>{startup.score}</b>
                <span className="ad-score-outof">/100</span>
              </td>
              <td>
                <button
                  type="button"
                  className="ad-row-arrow"
                  onClick={onOpen}
                  aria-label={`Open ${startup.name}`}
                >
                  <AdminIcon name="arrow" size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdminDashboardHome({ setActivePage }) {
  const handleExport = () => {
    const csvRows = [
      ["Startup", "Founder", "Industry", "Stage", "Status", "Score"],
      ...startups.map((startup) => [
        startup.name,
        startup.founder,
        startup.industry,
        startup.stage,
        startup.status,
        startup.score,
      ]),
    ];

    const csv = csvRows
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "startuphub-startup-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <AdminPageHeader
        onAddStartup={() => setActivePage("Startup Management")}
        onExport={handleExport}
      />

      <section className="ad-stats-grid">
        <AdminStatCard
          label="Registered Startups"
          value="184"
          change="+12.4%"
          icon="rocket"
        />
        <AdminStatCard
          label="Student Entrepreneurs"
          value="426"
          change="+8.2%"
          icon="users"
          tone="purple"
        />
        <AdminStatCard
          label="Applications Received"
          value="248"
          change="+18.6%"
          icon="file"
          tone="teal"
        />
        <AdminStatCard
          label="Pending Review"
          value="36"
          change="-4.1%"
          icon="clock"
          tone="orange"
        />
      </section>

      <section className="ad-metric-strip">
        <div>
          <span className="ad-metric-dot approved" />
          <small>Approved startups</small>
          <b>112</b>
          <em>61% approval rate</em>
        </div>
        <div>
          <span className="ad-metric-dot incubation" />
          <small>Under incubation</small>
          <b>68</b>
          <em>12 graduating soon</em>
        </div>
        <div>
          <span className="ad-metric-dot rejected" />
          <small>Rejected applications</small>
          <b>41</b>
          <em>16.5% of total</em>
        </div>
        <div>
          <span className="ad-metric-dot mentors" />
          <small>Active mentors</small>
          <b>34</b>
          <em>92% availability</em>
        </div>
      </section>

      <section className="ad-dashboard-grid">
        <div className="ad-panel ad-chart-panel">
          <div className="ad-panel-head">
            <div>
              <h3>Startup registration trends</h3>
              <p>Monthly registrations across the academic year</p>
            </div>
            <select defaultValue="Last 12 months" aria-label="Chart period">
              <option>Last 12 months</option>
              <option>Last 6 months</option>
            </select>
          </div>

          <div className="ad-chart-summary">
            <b>184</b>
            <span>
              <AdminIcon name="trend" size={14} /> 18.6%
            </span>
            <small>total registrations</small>
          </div>

          <AdminMiniBars />
        </div>

        <div className="ad-panel ad-industry-panel">
          <div className="ad-panel-head">
            <div>
              <h3>Industry distribution</h3>
              <p>Startups by primary sector</p>
            </div>
            <button
              type="button"
              className="ad-text-button"
              onClick={() => setActivePage("Reports & Analytics")}
            >
              View report
            </button>
          </div>

          <AdminDonut />
        </div>
      </section>

      <section className="ad-panel ad-recent-panel">
        <div className="ad-panel-head">
          <div>
            <h3>Recent startup submissions</h3>
            <p>New applications requiring your attention</p>
          </div>
          <button
            type="button"
            className="ad-text-button"
            onClick={() => setActivePage("Application Management")}
          >
            View all applications <AdminIcon name="arrow" size={15} />
          </button>
        </div>

        <AdminStartupTable
          onOpen={() => setActivePage("Application Management")}
        />
      </section>
    </>
  );
}

function AdminPlaceholder({ page }) {
  const descriptions = {
    "Student Management":
      "View student profiles, academic details, startup participation and account status.",
    "Startup Management":
      "Explore registered startups, founder information, sectors and incubation progress.",
    "Application Management":
      "Review submitted startup applications and manage their progress.",
    "Eligibility & Screening":
      "Review eligibility requirements and screen startup applications.",
    "Evaluation & Review":
      "Assess startup applications using evaluation criteria and review scores.",
    "Mentorship Management":
      "Manage mentors, assigned startups and mentorship activities.",
    "Notifications & Announcements":
      "Create and manage platform announcements and important notifications.",
    "Reports & Analytics":
      "Review startup ecosystem performance, trends and platform reports.",
    "Role Management": "Manage platform roles and access permissions.",
    Settings: "Manage administrator account and workspace preferences.",
  };

  return (
    <section className="ad-placeholder-page">
      <span className="ad-eyebrow">INCUBATION CELL / ADMINISTRATION</span>
      <h1>{page}</h1>
      <p>{descriptions[page] || "Manage this section of StartupHub."}</p>
      <div className="ad-placeholder-card">
        <span className="ad-placeholder-icon">
          <AdminIcon name="settings" size={24} />
        </span>
        <h2>{page} workspace</h2>
        <p>
          This section will be built to match the Figma reference in the next
          development step.
        </p>
      </div>
    </section>
  );
}

function AdminDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformName, setPlatformName] = useState("StartupHub");

  return (
    <div className="ad-app-shell">
      <AdminSidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        platformName={platformName}
      />

      <div className="ad-main-shell">
        <AdminTopbar
          activePage={activePage}
          onLogout={onLogout}
          onMenu={() => setMobileOpen(true)}
        />

        <main className="ad-content">
          {activePage === "Dashboard" ? (
            <AdminDashboardHome setActivePage={setActivePage} />
          ) : activePage === "Student Management" ? (
            <AdminUsers />
          ) : activePage === "Startup Management" ? (
            <StartupManagement />
          ) : activePage === "Application Management" ? (
            <ApplicationManagement />
          ) : activePage === "Eligibility & Screening" ? (
            <EligibilityScreening />
          ) : activePage === "Evaluation & Review" ? (
            <EvaluationReview />
          ) : activePage === "Mentorship Management" ? (
            <MentorshipManagement />
          ) : activePage === "Notifications & Announcements" ? (
            <NotificationsAnnouncements />
          ) : activePage === "Reports & Analytics" ? (
            <ReportsAnalytics />
          ) : activePage === "Role Management" ? (
            <RoleManagement />
          ) : activePage === "Settings" ? (
            <AdminSettings
              platformName={platformName}
              onSavePlatformName={setPlatformName}
            />
          ) : (
            <AdminPlaceholder page={activePage} />
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;