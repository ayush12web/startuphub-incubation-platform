
import React, { useState } from "react";
import "./MentorProgressReports.css";

const initialReports = [
  {
    id: 1,
    startup: "EcoLoop",
    founder: "Ananya Rao",
    industry: "CleanTech",
    stage: "MVP",
    progress: 78,
    milestones: 8,
    completed: 6,
    lastUpdate: "Dec 2, 2026",
    status: "On Track",
    remarks: "Product development is progressing well.",
  },
  {
    id: 2,
    startup: "MediSync AI",
    founder: "Arjun Mehta",
    industry: "HealthTech",
    stage: "Prototype",
    progress: 65,
    milestones: 10,
    completed: 6,
    lastUpdate: "Dec 1, 2026",
    status: "On Track",
    remarks: "Prototype testing is underway.",
  },
  {
    id: 3,
    startup: "FarmFlow",
    founder: "Rohan Patel",
    industry: "AgriTech",
    stage: "Early Stage",
    progress: 45,
    milestones: 8,
    completed: 3,
    lastUpdate: "Nov 29, 2026",
    status: "Needs Attention",
    remarks: "The team needs to improve its market validation.",
  },
  {
    id: 4,
    startup: "SkillBridge",
    founder: "Ishita Verma",
    industry: "EdTech",
    stage: "Idea Stage",
    progress: 30,
    milestones: 6,
    completed: 2,
    lastUpdate: "Nov 27, 2026",
    status: "Needs Attention",
    remarks: "Business model development is still in progress.",
  },
  {
    id: 5,
    startup: "GridZen",
    founder: "Kabir Shah",
    industry: "Energy",
    stage: "MVP",
    progress: 88,
    milestones: 8,
    completed: 7,
    lastUpdate: "Dec 3, 2026",
    status: "On Track",
    remarks: "The startup is close to completing its current milestones.",
  },
];

function MentorProgressReports() {
  const [reports, setReports] = useState(initialReports);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [remark, setRemark] = useState("");

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.startup.toLowerCase().includes(search.toLowerCase()) ||
      report.founder.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || report.status === filter;

    return matchesSearch && matchesFilter;
  });

  const averageProgress = Math.round(
    reports.reduce((total, report) => total + report.progress, 0) /
      reports.length
  );

  const saveRemark = () => {
    if (!remark.trim()) {
      alert("Please enter a progress remark.");
      return;
    }

    setReports((previous) =>
      previous.map((report) =>
        report.id === selectedReport.id
          ? {
              ...report,
              remarks: remark,
              lastUpdate: new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            }
          : report
      )
    );

    setSelectedReport(null);
    setRemark("");
    alert("Progress report updated successfully!");
  };

  const openReport = (report) => {
    setSelectedReport(report);
    setRemark(report.remarks);
  };

  return (
    <div className="mpr-page">
      <div className="mpr-heading">
        <div>
          <span className="mpr-eyebrow">MENTOR WORKSPACE</span>
          <h1>Progress Reports</h1>
          <p>Monitor startup milestones and track development progress.</p>
        </div>
      </div>

      <div className="mpr-stats">
        <div className="mpr-stat-card">
          <span>Assigned Startups</span>
          <h2>{reports.length}</h2>
          <small>Startups being monitored</small>
        </div>

        <div className="mpr-stat-card">
          <span>Average Progress</span>
          <h2>{averageProgress}%</h2>
          <small>Across all assigned startups</small>
        </div>

        <div className="mpr-stat-card">
          <span>On Track</span>
          <h2>
            {reports.filter((r) => r.status === "On Track").length}
          </h2>
          <small>Progressing as planned</small>
        </div>

        <div className="mpr-stat-card">
          <span>Needs Attention</span>
          <h2>
            {reports.filter((r) => r.status === "Needs Attention").length}
          </h2>
          <small>Require additional guidance</small>
        </div>
      </div>

      <div className="mpr-content-card">
        <div className="mpr-content-heading">
          <div>
            <h2>Startup Progress Overview</h2>
            <p>Review milestones and provide progress feedback.</p>
          </div>
        </div>

        <div className="mpr-toolbar">
          <input
            type="text"
            placeholder="Search startup or founder..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="On Track">On Track</option>
            <option value="Needs Attention">Needs Attention</option>
          </select>
        </div>

        <div className="mpr-table-wrapper">
          <table className="mpr-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Industry</th>
                <th>Stage</th>
                <th>Milestones</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Last Update</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>
                    <strong>{report.startup}</strong>
                    <small>{report.founder}</small>
                  </td>
                  <td>{report.industry}</td>
                  <td>{report.stage}</td>
                  <td>
                    {report.completed}/{report.milestones}
                  </td>
                  <td>
                    <div className="mpr-progress-cell">
                      <div className="mpr-progress-track">
                        <div
                          className="mpr-progress-fill"
                          style={{ width: `${report.progress}%` }}
                        />
                      </div>
                      <strong>{report.progress}%</strong>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`mpr-status ${
                        report.status === "On Track"
                          ? "on-track"
                          : "attention"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td>{report.lastUpdate}</td>
                  <td>
                    <button
                      className="mpr-view-btn"
                      onClick={() => openReport(report)}
                    >
                      View Report
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="8" className="mpr-empty">
                    No progress reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedReport && (
        <div className="mpr-overlay">
          <div className="mpr-modal">
            <div className="mpr-modal-heading">
              <div>
                <span className="mpr-eyebrow">STARTUP PROGRESS REPORT</span>
                <h2>{selectedReport.startup}</h2>
                <p>
                  {selectedReport.founder} · {selectedReport.industry}
                </p>
              </div>

              <button
                className="mpr-close"
                onClick={() => setSelectedReport(null)}
              >
                ×
              </button>
            </div>

            <div className="mpr-report-summary">
              <div>
                <span>Overall Progress</span>
                <strong>{selectedReport.progress}%</strong>
              </div>

              <div className="mpr-large-progress">
                <div
                  style={{ width: `${selectedReport.progress}%` }}
                />
              </div>

              <p>
                {selectedReport.completed} of {selectedReport.milestones}{" "}
                milestones completed
              </p>
            </div>

            <div className="mpr-report-details">
              <div>
                <span>Founder</span>
                <strong>{selectedReport.founder}</strong>
              </div>
              <div>
                <span>Industry</span>
                <strong>{selectedReport.industry}</strong>
              </div>
              <div>
                <span>Startup Stage</span>
                <strong>{selectedReport.stage}</strong>
              </div>
              <div>
                <span>Last Updated</span>
                <strong>{selectedReport.lastUpdate}</strong>
              </div>
              <div>
                <span>Current Status</span>
                <strong>{selectedReport.status}</strong>
              </div>
            </div>

            <div className="mpr-remark-section">
              <label htmlFor="mpr-remark">Mentor Remarks</label>
              <textarea
                id="mpr-remark"
                rows="4"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Add progress observations and suggestions..."
              />
            </div>

            <div className="mpr-modal-actions">
              <button
                className="mpr-cancel-btn"
                onClick={() => setSelectedReport(null)}
              >
                Close
              </button>

              <button
                className="mpr-save-btn"
                onClick={saveRemark}
              >
                Save Remarks
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentorProgressReports;
