
import React, { useState } from "react";
import "./MentorEvaluationReview.css";

const initialEvaluations = [
  {
    id: 1,
    name: "EcoLoop",
    founder: "Ananya Rao",
    industry: "CleanTech",
    stage: "MVP",
    submitted: "May 24, 2025",
    status: "Pending Review",
    innovation: 9,
    market: 8,
    feasibility: 8,
    scalability: 9,
    feedback: "",
  },
  {
    id: 2,
    name: "MediSync AI",
    founder: "Arjun Mehta",
    industry: "HealthTech",
    stage: "Prototype",
    submitted: "May 22, 2025",
    status: "Reviewed",
    innovation: 9,
    market: 9,
    feasibility: 8,
    scalability: 9,
    feedback: "Strong idea with good market potential.",
  },
  {
    id: 3,
    name: "FarmFlow",
    founder: "Rohan Patel",
    industry: "AgriTech",
    stage: "Early Stage",
    submitted: "May 20, 2025",
    status: "Pending Review",
    innovation: 8,
    market: 8,
    feasibility: 9,
    scalability: 8,
    feedback: "",
  },
  {
    id: 4,
    name: "SkillBridge",
    founder: "Ishita Verma",
    industry: "EdTech",
    stage: "Idea Stage",
    submitted: "May 18, 2025",
    status: "Pending Review",
    innovation: 7,
    market: 8,
    feasibility: 7,
    scalability: 8,
    feedback: "",
  },
];

function MentorEvaluationReview() {
  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [scores, setScores] = useState({});
  const [feedback, setFeedback] = useState("");

  const filteredEvaluations = evaluations.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.founder.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && item.status === "Pending Review") ||
      (filter === "Reviewed" && item.status === "Reviewed");

    return matchesSearch && matchesFilter;
  });

  const openEvaluation = (item) => {
    setSelected(item);

    setScores({
      innovation: item.innovation,
      market: item.market,
      feasibility: item.feasibility,
      scalability: item.scalability,
    });

    setFeedback(item.feedback);
  };

  const updateScore = (field, value) => {
    setScores((previous) => ({
      ...previous,
      [field]: Number(value),
    }));
  };

  const submitEvaluation = () => {
    if (!feedback.trim()) {
      alert("Please add feedback before submitting.");
      return;
    }

    setEvaluations((previous) =>
      previous.map((item) =>
        item.id === selected.id
          ? {
              ...item,
              ...scores,
              feedback,
              status: "Reviewed",
            }
          : item
      )
    );

    setSelected(null);
    alert("Evaluation submitted successfully!");
  };

  const averageScore = (item) => {
    const total =
      item.innovation +
      item.market +
      item.feasibility +
      item.scalability;

    return (total / 4).toFixed(1);
  };

  return (
    <div className="mer-page">
      <div className="mer-heading">
        <div>
          <span className="mer-eyebrow">MENTOR WORKSPACE</span>
          <h1>Evaluation & Review</h1>
          <p>Review assigned startups and provide your expert evaluation.</p>
        </div>
      </div>

      <div className="mer-stats">
        <div className="mer-stat-card">
          <span>Total Evaluations</span>
          <h2>{evaluations.length}</h2>
          <small>Assigned to you</small>
        </div>

        <div className="mer-stat-card">
          <span>Pending Reviews</span>
          <h2>
            {evaluations.filter((item) => item.status === "Pending Review").length}
          </h2>
          <small>Awaiting your feedback</small>
        </div>

        <div className="mer-stat-card">
          <span>Completed Reviews</span>
          <h2>
            {evaluations.filter((item) => item.status === "Reviewed").length}
          </h2>
          <small>Evaluations submitted</small>
        </div>

        <div className="mer-stat-card">
          <span>Average Score</span>
          <h2>
            {(
              evaluations.reduce(
                (sum, item) => sum + Number(averageScore(item)),
                0
              ) / evaluations.length
            ).toFixed(1)}
          </h2>
          <small>Out of 10</small>
        </div>
      </div>

      <div className="mer-content-card">
        <div className="mer-list-heading">
          <div>
            <h2>Startup Applications</h2>
            <p>Evaluate and review your assigned startups.</p>
          </div>
        </div>

        <div className="mer-toolbar">
          <input
            type="text"
            placeholder="Search startup or founder..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Evaluations</option>
            <option value="Pending">Pending Review</option>
            <option value="Reviewed">Reviewed</option>
          </select>
        </div>

        <div className="mer-table-wrapper">
          <table className="mer-table">
            <thead>
              <tr>
                <th>Startup</th>
                <th>Founder</th>
                <th>Industry</th>
                <th>Stage</th>
                <th>Score</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvaluations.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>{item.founder}</td>
                  <td>{item.industry}</td>
                  <td>{item.stage}</td>
                  <td>
                    <strong>{averageScore(item)}/10</strong>
                  </td>
                  <td>
                    <span
                      className={`mer-status ${
                        item.status === "Reviewed" ? "reviewed" : "pending"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="mer-review-btn"
                      onClick={() => openEvaluation(item)}
                    >
                      {item.status === "Reviewed" ? "View / Edit" : "Review"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEvaluations.length === 0 && (
                <tr>
                  <td colSpan="7" className="mer-empty">
                    No evaluations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="mer-modal-overlay">
          <div className="mer-modal">
            <div className="mer-modal-header">
              <div>
                <span className="mer-eyebrow">STARTUP EVALUATION</span>
                <h2>{selected.name}</h2>
                <p>
                  {selected.founder} · {selected.industry} · {selected.stage}
                </p>
              </div>

              <button
                className="mer-close"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
            </div>

            <div className="mer-score-section">
              <h3>Evaluation Criteria</h3>
              <p>Rate each category from 1 to 10.</p>

              {[
                ["innovation", "Innovation & Uniqueness"],
                ["market", "Market Potential"],
                ["feasibility", "Technical Feasibility"],
                ["scalability", "Growth & Scalability"],
              ].map(([field, label]) => (
                <div className="mer-score-row" key={field}>
                  <label>{label}</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scores[field] || 1}
                    onChange={(e) => updateScore(field, e.target.value)}
                  />
                  <strong>{scores[field] || 1}/10</strong>
                </div>
              ))}
            </div>

            <div className="mer-feedback-section">
              <label htmlFor="mer-feedback">Mentor Feedback</label>
              <textarea
                id="mer-feedback"
                rows="5"
                placeholder="Write your feedback, suggestions, and recommendations..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>

            <div className="mer-modal-actions">
              <button
                className="mer-cancel-btn"
                onClick={() => setSelected(null)}
              >
                Cancel
              </button>

              <button
                className="mer-submit-btn"
                onClick={submitEvaluation}
              >
                Submit Evaluation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentorEvaluationReview;
