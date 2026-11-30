
import React, { useMemo, useState } from "react";
import "./EvaluationReview.css";

const initialEvaluations = [
  {
    id: "EVA-1001",
    startup: "EcoLoop",
    founder: "Ananya Rao",
    industry: "CleanTech",
    submitted: "Nov 26, 2026",
    innovation: 18,
    market: 17,
    feasibility: 16,
    team: 18,
    scalability: 17,
    feedback: "Strong concept with good market potential. Validate customer demand further.",
    recommendation: "Shortlist",
    status: "Completed",
  },
  {
    id: "EVA-1002",
    startup: "MediSync AI",
    founder: "Arjun Mehta",
    industry: "HealthTech",
    submitted: "Nov 25, 2026",
    innovation: 19,
    market: 18,
    feasibility: 17,
    team: 16,
    scalability: 18,
    feedback: "Promising healthcare solution. Further technical validation is recommended.",
    recommendation: "Shortlist",
    status: "Completed",
  },
  {
    id: "EVA-1003",
    startup: "FarmFlow",
    founder: "Rohan Patel",
    industry: "AgriTech",
    submitted: "Nov 24, 2026",
    innovation: 15,
    market: 14,
    feasibility: 13,
    team: 15,
    scalability: 14,
    feedback: "",
    recommendation: "Pending",
    status: "Pending",
  },
  {
    id: "EVA-1004",
    startup: "SkillBridge",
    founder: "Ishita Verma",
    industry: "EdTech",
    submitted: "Nov 23, 2026",
    innovation: 12,
    market: 13,
    feasibility: 11,
    team: 14,
    scalability: 12,
    feedback: "",
    recommendation: "Pending",
    status: "Pending",
  },
  {
    id: "EVA-1005",
    startup: "GridZen",
    founder: "Kabir Shah",
    industry: "Energy",
    submitted: "Nov 22, 2026",
    innovation: 16,
    market: 17,
    feasibility: 15,
    team: 16,
    scalability: 18,
    feedback: "Good potential. Review the financial assumptions before final selection.",
    recommendation: "Shortlist",
    status: "Completed",
  },
];

function EvaluationBadge({ status }) {
  return (
    <span className={`er-badge er-badge-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

function getTotal(evaluation) {
  return (
    Number(evaluation.innovation) +
    Number(evaluation.market) +
    Number(evaluation.feasibility) +
    Number(evaluation.team) +
    Number(evaluation.scalability)
  );
}

export default function EvaluationReview() {
  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);

  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((evaluation) => {
      const term = search.toLowerCase();

      const matchesSearch =
        evaluation.id.toLowerCase().includes(term) ||
        evaluation.startup.toLowerCase().includes(term) ||
        evaluation.founder.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        evaluation.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [evaluations, search, statusFilter]);

  const completedCount = evaluations.filter(
    (evaluation) => evaluation.status === "Completed"
  ).length;

  const pendingCount = evaluations.filter(
    (evaluation) => evaluation.status === "Pending"
  ).length;

  const averageScore =
    completedCount === 0
      ? 0
      : Math.round(
          evaluations
            .filter((evaluation) => evaluation.status === "Completed")
            .reduce((sum, evaluation) => sum + getTotal(evaluation), 0) /
            completedCount
        );

  const shortlistCount = evaluations.filter(
    (evaluation) => evaluation.recommendation === "Shortlist"
  ).length;

  const openEvaluation = (evaluation) => {
    setSelectedEvaluation({ ...evaluation });
  };

  const updateField = (field, value) => {
    setSelectedEvaluation((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveEvaluation = () => {
    const updatedEvaluation = {
      ...selectedEvaluation,
      status: "Completed",
    };

    setEvaluations((previous) =>
      previous.map((evaluation) =>
        evaluation.id === updatedEvaluation.id
          ? updatedEvaluation
          : evaluation
      )
    );

    setSelectedEvaluation(null);
  };

  return (
    <div className="er-page">
      <div className="er-heading">
        <div>
          <span className="er-eyebrow">ASSESSMENT CENTRE</span>
          <h1>Evaluation & Review</h1>
          <p>Score startup proposals and record evaluator recommendations.</p>
        </div>
      </div>

      <div className="er-stats">
        <div className="er-stat-card">
          <span>Total Evaluations</span>
          <strong>{evaluations.length}</strong>
          <small>Assigned for assessment</small>
        </div>

        <div className="er-stat-card">
          <span>Completed</span>
          <strong>{completedCount}</strong>
          <small>Evaluations submitted</small>
        </div>

        <div className="er-stat-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
          <small>Awaiting assessment</small>
        </div>

        <div className="er-stat-card">
          <span>Average Score</span>
          <strong>{averageScore}<small className="er-out-of"> / 100</small></strong>
          <small>Across completed evaluations</small>
        </div>

        <div className="er-stat-card">
          <span>Shortlisted</span>
          <strong>{shortlistCount}</strong>
          <small>Recommended for next stage</small>
        </div>
      </div>

      <section className="er-panel">
        <div className="er-panel-heading">
          <div>
            <h2>Startup Evaluations</h2>
            <p>Review scores and manage evaluation records.</p>
          </div>
          <span className="er-total">
            {filteredEvaluations.length} Records
          </span>
        </div>

        <div className="er-toolbar">
          <div className="er-search">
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
            <option>Pending</option>
            <option>Completed</option>
          </select>

          <button
            className="er-clear"
            onClick={() => {
              setSearch("");
              setStatusFilter("All Statuses");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="er-table-wrap">
          <table className="er-table">
            <thead>
              <tr>
                <th>EVALUATION ID</th>
                <th>STARTUP / FOUNDER</th>
                <th>INDUSTRY</th>
                <th>SCORE</th>
                <th>RECOMMENDATION</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvaluations.map((evaluation) => (
                <tr key={evaluation.id}>
                  <td>
                    <strong className="er-id">{evaluation.id}</strong>
                  </td>
                  <td>
                    <div className="er-startup-name">{evaluation.startup}</div>
                    <small>{evaluation.founder}</small>
                  </td>
                  <td>{evaluation.industry}</td>
                  <td>
                    <strong className="er-score">
                      {getTotal(evaluation)}
                    </strong>
                    <span className="er-score-total"> / 100</span>
                  </td>
                  <td>{evaluation.recommendation}</td>
                  <td>
                    <EvaluationBadge status={evaluation.status} />
                  </td>
                  <td>
                    <button
                      className="er-review-button"
                      onClick={() => openEvaluation(evaluation)}
                    >
                      {evaluation.status === "Completed" ? "View / Edit" : "Evaluate"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEvaluations.length === 0 && (
                <tr>
                  <td colSpan="7" className="er-empty">
                    No evaluation records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedEvaluation && (
        <div
          className="er-modal-backdrop"
          onClick={() => setSelectedEvaluation(null)}
        >
          <div className="er-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="er-modal-close"
              onClick={() => setSelectedEvaluation(null)}
            >
              ×
            </button>

            <span className="er-eyebrow">STARTUP ASSESSMENT</span>
            <h2>{selectedEvaluation.startup}</h2>
            <p className="er-modal-subtitle">
              {selectedEvaluation.id} · {selectedEvaluation.founder}
            </p>

            <div className="er-score-summary">
              <div>
                <small>Overall Evaluation Score</small>
                <strong>{getTotal(selectedEvaluation)} / 100</strong>
              </div>
              <EvaluationBadge status={selectedEvaluation.status} />
            </div>

            <h3 className="er-section-title">Evaluation Criteria</h3>

            {[
              { key: "innovation", label: "Innovation", max: 20 },
              { key: "market", label: "Market Potential", max: 20 },
              { key: "feasibility", label: "Technical Feasibility", max: 20 },
              { key: "team", label: "Team Strength", max: 20 },
              { key: "scalability", label: "Scalability", max: 20 },
            ].map((criterion) => (
              <div className="er-criterion" key={criterion.key}>
                <label htmlFor={`score-${criterion.key}`}>
                  {criterion.label}
                </label>
                <div className="er-score-input">
                  <input
                    id={`score-${criterion.key}`}
                    type="number"
                    min="0"
                    max={criterion.max}
                    value={selectedEvaluation[criterion.key]}
                    onChange={(event) =>
                      updateField(
                        criterion.key,
                        Math.min(
                          criterion.max,
                          Math.max(0, Number(event.target.value))
                        )
                      )
                    }
                  />
                  <span>/ {criterion.max}</span>
                </div>
              </div>
            ))}

            <div className="er-feedback-field">
              <label htmlFor="er-feedback">Evaluator Feedback</label>
              <textarea
                id="er-feedback"
                rows="4"
                placeholder="Write your observations and suggestions..."
                value={selectedEvaluation.feedback}
                onChange={(event) =>
                  updateField("feedback", event.target.value)
                }
              />
            </div>

            <div className="er-feedback-field">
              <label htmlFor="er-recommendation">Final Recommendation</label>
              <select
                id="er-recommendation"
                value={selectedEvaluation.recommendation}
                onChange={(event) =>
                  updateField("recommendation", event.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="Shortlist">Shortlist</option>
                <option value="Further Review">Further Review</option>
                <option value="Not Recommended">Not Recommended</option>
              </select>
            </div>

            <div className="er-modal-actions">
              <button
                className="er-cancel"
                onClick={() => setSelectedEvaluation(null)}
              >
                Cancel
              </button>
              <button
                className="er-save"
                onClick={saveEvaluation}
                disabled={
                  ![
                    selectedEvaluation.innovation,
                    selectedEvaluation.market,
                    selectedEvaluation.feasibility,
                    selectedEvaluation.team,
                    selectedEvaluation.scalability,
                  ].every(
                    (score) =>
                      Number.isFinite(Number(score)) &&
                      Number(score) >= 0 &&
                      Number(score) <= 20
                  )
                }
              >
                Save Evaluation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
