
import React, { useState } from "react";
import "./ReportsAnalytics.css";

const monthlyApplications = [
  { month: "Jun", applications: 28 },
  { month: "Jul", applications: 42 },
  { month: "Aug", applications: 35 },
  { month: "Sep", applications: 58 },
  { month: "Oct", applications: 47 },
  { month: "Nov", applications: 72 },
];

const applicationStatuses = [
  { label: "Approved", value: 38, color: "#35ad83" },
  { label: "Pending", value: 24, color: "#e9a23b" },
  { label: "Under Review", value: 22, color: "#7584df" },
  { label: "Rejected", value: 16, color: "#e16d78" },
];

const startupCategories = [
  { name: "Technology", count: 32, percentage: 80, color: "#7867d9" },
  { name: "Healthcare", count: 24, percentage: 60, color: "#36a98a" },
  { name: "Education", count: 18, percentage: 45, color: "#e6a348" },
  { name: "Agriculture", count: 14, percentage: 35, color: "#5797d4" },
  { name: "Other", count: 12, percentage: 30, color: "#d77d9a" },
];

const recentActivities = [
  {
    id: 1,
    title: "New startup registered",
    detail: "EcoLoop was registered by Aarav Sharma.",
    time: "Today, 10:30 AM",
    type: "startup",
  },
  {
    id: 2,
    title: "Application approved",
    detail: "APP-1004 was approved by the admin team.",
    time: "Today, 09:15 AM",
    type: "approved",
  },
  {
    id: 3,
    title: "New student joined",
    detail: "A new student account was created.",
    time: "Yesterday, 04:20 PM",
    type: "student",
  },
  {
    id: 4,
    title: "Mentorship session completed",
    detail: "A mentorship session with Priya Sharma was completed.",
    time: "Yesterday, 02:45 PM",
    type: "mentor",
  },
];

function ReportIcon({ type }) {
  const icons = {
    students: "♙",
    startups: "▣",
    applications: "▤",
    mentors: "♧",
    startup: "▣",
    approved: "✓",
    student: "♙",
    mentor: "♧",
  };

  return <span className="ra-icon-symbol">{icons[type] || "•"}</span>;
}

function ReportStatCard({ label, value, change, type, color }) {
  return (
    <div className="ra-stat-card">
      <div className={`ra-stat-icon ${color}`}>
        <ReportIcon type={type} />
      </div>
      <div className="ra-stat-info">
        <p>{label}</p>
        <h2>{value}</h2>
        <span className="ra-stat-change">{change}</span>
      </div>
    </div>
  );
}

function ApplicationStatusChart() {
  const total = applicationStatuses.reduce(
    (sum, item) => sum + item.value,
    0
  );

  let currentAngle = 0;

  const gradient = applicationStatuses
    .map((item) => {
      const start = currentAngle;
      const end = currentAngle + (item.value / total) * 360;
      currentAngle = end;
      return `${item.color} ${start}deg ${end}deg`;
    })
    .join(", ");

  return (
    <div className="ra-status-chart-content">
      <div
        className="ra-donut-chart"
        style={{ background: `conic-gradient(${gradient})` }}
      >
        <div className="ra-donut-hole">
          <strong>{total}</strong>
          <span>Applications</span>
        </div>
      </div>

      <div className="ra-status-legend">
        {applicationStatuses.map((item) => (
          <div className="ra-legend-item" key={item.label}>
            <span
              className="ra-legend-dot"
              style={{ background: item.color }}
            />
            <span className="ra-legend-label">{item.label}</span>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReportsAnalytics() {
  const [period, setPeriod] = useState("Last 6 Months");

  const maxApplications = Math.max(
    ...monthlyApplications.map((item) => item.applications)
  );

  const displayedApplications =
    period === "Last 3 Months"
      ? monthlyApplications.slice(-3)
      : monthlyApplications;

  const totalApplications = applicationStatuses.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="ra-page">
      <div className="ra-page-heading">
        <div>
          <span className="ra-eyebrow">PLATFORM INSIGHTS</span>
          <h1>Reports & Analytics</h1>
          <p>
            Track platform performance and understand your StartupHub
            community.
          </p>
        </div>

        <div className="ra-period-control">
          <label htmlFor="ra-period">Report Period</label>
          <select
            id="ra-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option>Last 6 Months</option>
            <option>Last 3 Months</option>
          </select>
        </div>
      </div>

      <div className="ra-stats-grid">
        <ReportStatCard
          label="Total Students"
          value="1,248"
          change="↑ 12% from last month"
          type="students"
          color="purple"
        />
        <ReportStatCard
          label="Registered Startups"
          value="186"
          change="↑ 8% from last month"
          type="startups"
          color="blue"
        />
        <ReportStatCard
          label="Total Applications"
          value="342"
          change="↑ 18% from last month"
          type="applications"
          color="orange"
        />
        <ReportStatCard
          label="Active Mentors"
          value="28"
          change="↑ 4% from last month"
          type="mentors"
          color="green"
        />
      </div>

      <div className="ra-main-grid">
        <section className="ra-panel ra-trend-panel">
          <div className="ra-panel-heading">
            <div>
              <h2>Application Trends</h2>
              <p>Applications received over time</p>
            </div>
            <span className="ra-panel-tag">Monthly</span>
          </div>

          <div className="ra-bar-chart">
            <div className="ra-y-axis">
              <span>80</span>
              <span>60</span>
              <span>40</span>
              <span>20</span>
              <span>0</span>
            </div>

            <div className="ra-chart-area">
              <div className="ra-grid-lines">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="ra-bars">
                {displayedApplications.map((item) => (
                  <div className="ra-bar-column" key={item.month}>
                    <div className="ra-bar-value">{item.applications}</div>
                    <div
                      className="ra-bar"
                      style={{
                        height: `${(item.applications / 80) * 100}%`,
                      }}
                      title={`${item.applications} applications`}
                    />
                    <span className="ra-bar-label">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="ra-panel ra-status-panel">
          <div className="ra-panel-heading">
            <div>
              <h2>Application Status</h2>
              <p>Current application distribution</p>
            </div>
          </div>

          <ApplicationStatusChart />

          <div className="ra-status-total">
            <span>Total applications represented</span>
            <strong>{totalApplications}</strong>
          </div>
        </section>
      </div>

      <div className="ra-bottom-grid">
        <section className="ra-panel ra-category-panel">
          <div className="ra-panel-heading">
            <div>
              <h2>Startup Categories</h2>
              <p>Distribution of registered startups</p>
            </div>
          </div>

          <div className="ra-category-list">
            {startupCategories.map((category) => (
              <div className="ra-category-item" key={category.name}>
                <div className="ra-category-info">
                  <span>{category.name}</span>
                  <strong>{category.count}</strong>
                </div>
                <div className="ra-progress-track">
                  <div
                    className="ra-progress-fill"
                    style={{
                      width: `${category.percentage}%`,
                      background: category.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ra-panel ra-activity-panel">
          <div className="ra-panel-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest updates across the platform</p>
            </div>
          </div>

          <div className="ra-activity-list">
            {recentActivities.map((activity) => (
              <div className="ra-activity-item" key={activity.id}>
                <div className={`ra-activity-icon ${activity.type}`}>
                  <ReportIcon type={activity.type} />
                </div>
                <div className="ra-activity-content">
                  <strong>{activity.title}</strong>
                  <p>{activity.detail}</p>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="ra-report-note">
        <span>ⓘ</span>
        <p>
          These analytics currently use sample demonstration data. Live
          platform figures will be displayed after backend integration.
        </p>
      </div>
    </div>
  );
}
