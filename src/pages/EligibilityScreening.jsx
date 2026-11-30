
import React, { useMemo, useState } from "react";
import "./EligibilityScreening.css";

const initialRecords = [
  {
    id: "SCR-1001",
    startup: "EcoLoop",
    founder: "Ananya Rao",
    email: "ananya@example.com",
    industry: "CleanTech",
    stage: "MVP",
    teamSize: 4,
    hasPitchDeck: true,
    hasBusinessPlan: true,
    hasRegistration: true,
    status: "Eligible",
  },
  {
    id: "SCR-1002",
    startup: "MediSync AI",
    founder: "Arjun Mehta",
    email: "arjun@example.com",
    industry: "HealthTech",
    stage: "Prototype",
    teamSize: 3,
    hasPitchDeck: true,
    hasBusinessPlan: true,
    hasRegistration: false,
    status: "Needs More Information",
  },
  {
    id: "SCR-1003",
    startup: "FarmFlow",
    founder: "Rohan Patel",
    email: "rohan@example.com",
    industry: "AgriTech",
    stage: "Early Stage",
    teamSize: 2,
    hasPitchDeck: true,
    hasBusinessPlan: false,
    hasRegistration: true,
    status: "Needs More Information",
  },
  {
    id: "SCR-1004",
    startup: "SkillBridge",
    founder: "Ishita Verma",
    email: "ishita@example.com",
    industry: "EdTech",
    stage: "Idea Stage",
    teamSize: 1,
    hasPitchDeck: false,
    hasBusinessPlan: false,
    hasRegistration: false,
    status: "Ineligible",
  },
  {
    id: "SCR-1005",
    startup: "GridZen",
    founder: "Kabir Shah",
    email: "kabir@example.com",
    industry: "Energy",
    stage: "MVP",
    teamSize: 5,
    hasPitchDeck: true,
    hasBusinessPlan: true,
    hasRegistration: true,
    status: "Eligible",
  },
  {
    id: "SCR-1006",
    startup: "StyleNest",
    founder: "Meera Kapoor",
    email: "meera@example.com",
    industry: "E-commerce",
    stage: "Prototype",
    teamSize: 2,
    hasPitchDeck: true,
    hasBusinessPlan: false,
    hasRegistration: false,
    status: "Needs More Information",
  },
];

function ScreeningBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");

  return (
    <span className={`es-badge es-badge-${className}`}>
      {status}
    </span>
  );
}

function Requirement({ label, completed }) {
  return (
    <div className="es-requirement">
      <span className={completed ? "es-check done" : "es-check missing"}>
        {completed ? "✓" : "!"}
      </span>
      <span>{label}</span>
      <strong>{completed ? "Provided" : "Missing"}</strong>
    </div>
  );
}

export default function EligibilityScreening() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const term = search.toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(term) ||
        record.startup.toLowerCase().includes(term) ||
        record.founder.toLowerCase().includes(term) ||
        record.email.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter]);

  const eligibleCount = records.filter(
    (record) => record.status === "Eligible"
  ).length;

  const ineligibleCount = records.filter(
    (record) => record.status === "Ineligible"
  ).length;

  const informationCount = records.filter(
    (record) => record.status === "Needs More Information"
  ).length;

  const updateStatus = (id, newStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, status: newStatus } : record
      )
    );

    setSelectedRecord((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  return (
    <div className="es-page">
      <div className="es-heading">
        <div>
          <span className="es-eyebrow">APPLICATION REVIEW</span>
          <h1>Eligibility & Screening</h1>
          <p>Check startup requirements before moving applications forward.</p>
        </div>
      </div>

      <div className="es-stats">
        <div className="es-stat-card">
          <span>Total Screened</span>
          <strong>{records.length}</strong>
          <small>Applications reviewed</small>
        </div>

        <div className="es-stat-card">
          <span>Eligible</span>
          <strong>{eligibleCount}</strong>
          <small>Meet the current checklist</small>
        </div>

        <div className="es-stat-card">
          <span>Ineligible</span>
          <strong>{ineligibleCount}</strong>
          <small>Do not currently qualify</small>
        </div>

        <div className="es-stat-card">
          <span>Needs Information</span>
          <strong>{informationCount}</strong>
          <small>Require additional documents</small>
        </div>
      </div>

      <section className="es-panel">
        <div className="es-panel-heading">
          <div>
            <h2>Startup Screening Records</h2>
            <p>Review the submitted information and screening status.</p>
          </div>
          <span className="es-total">
            {filteredRecords.length} Records
          </span>
        </div>

        <div className="es-toolbar">
          <div className="es-search">
            <span>⌕</span>
            <input
              placeholder="Search startup, founder or ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Eligible</option>
            <option>Ineligible</option>
            <option>Needs More Information</option>
          </select>

          <button
            className="es-clear"
            onClick={() => {
              setSearch("");
              setStatusFilter("All Statuses");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="es-table-wrap">
          <table className="es-table">
            <thead>
              <tr>
                <th>SCREENING ID</th>
                <th>STARTUP / FOUNDER</th>
                <th>INDUSTRY</th>
                <th>STAGE</th>
                <th>TEAM SIZE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td>
                    <strong className="es-id">{record.id}</strong>
                  </td>
                  <td>
                    <div className="es-startup-name">{record.startup}</div>
                    <small>{record.founder}</small>
                  </td>
                  <td>{record.industry}</td>
                  <td>{record.stage}</td>
                  <td>{record.teamSize} members</td>
                  <td>
                    <ScreeningBadge status={record.status} />
                  </td>
                  <td>
                    <button
                      className="es-view"
                      onClick={() => setSelectedRecord(record)}
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="7" className="es-empty">
                    No screening records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedRecord && (
        <div
          className="es-modal-backdrop"
          onClick={() => setSelectedRecord(null)}
        >
          <div className="es-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="es-modal-close"
              onClick={() => setSelectedRecord(null)}
            >
              ×
            </button>

            <span className="es-eyebrow">SCREENING REVIEW</span>
            <h2>{selectedRecord.startup}</h2>
            <p className="es-modal-subtitle">
              {selectedRecord.id} · {selectedRecord.founder}
            </p>

            <div className="es-modal-info">
              <div>
                <small>Founder Email</small>
                <strong>{selectedRecord.email}</strong>
              </div>
              <div>
                <small>Industry</small>
                <strong>{selectedRecord.industry}</strong>
              </div>
              <div>
                <small>Startup Stage</small>
                <strong>{selectedRecord.stage}</strong>
              </div>
              <div>
                <small>Team Size</small>
                <strong>{selectedRecord.teamSize} members</strong>
              </div>
            </div>

            <h3 className="es-checklist-title">Document Checklist</h3>

            <div className="es-checklist">
              <Requirement
                label="Pitch Deck"
                completed={selectedRecord.hasPitchDeck}
              />
              <Requirement
                label="Business Plan"
                completed={selectedRecord.hasBusinessPlan}
              />
              <Requirement
                label="Startup Registration"
                completed={selectedRecord.hasRegistration}
              />
            </div>

            <div className="es-current-status">
              Current Status
              <ScreeningBadge status={selectedRecord.status} />
            </div>

            <div className="es-modal-actions">
              <button
                className="es-ineligible"
                onClick={() =>
                  updateStatus(selectedRecord.id, "Ineligible")
                }
              >
                Mark Ineligible
              </button>

              <button
                className="es-more-info"
                onClick={() =>
                  updateStatus(selectedRecord.id, "Needs More Information")
                }
              >
                Needs Information
              </button>

              <button
                className="es-eligible"
                onClick={() =>
                  updateStatus(selectedRecord.id, "Eligible")
                }
              >
                Mark Eligible
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
