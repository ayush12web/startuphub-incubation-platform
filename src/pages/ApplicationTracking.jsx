import React from "react";
import "./ApplicationTracking.css";

const applications = [
  {
    id: 1,
    startup: "EcoSphere",
    role: "Marketing Intern",
    appliedOn: "12 Nov 2026",
    status: "Under Review",
    progress: 2,
    note: "Your application is being reviewed by the startup.",
  },
  {
    id: 2,
    startup: "NexaTech",
    role: "Frontend Developer Intern",
    appliedOn: "08 Nov 2026",
    status: "Shortlisted",
    progress: 3,
    note: "Congratulations! You have been shortlisted.",
  },
  {
    id: 3,
    startup: "MindBloom",
    role: "UI/UX Design Intern",
    appliedOn: "02 Nov 2026",
    status: "Application Submitted",
    progress: 1,
    note: "Your application has been successfully submitted.",
  },
];

const steps = [
  "Application Submitted",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Decision",
];

function getStatusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

function ApplicationTracking() {
  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <div>
          <span className="tracking-eyebrow">STUDENT PORTAL</span>
          <h1>Application Tracking</h1>
          <p>Keep track of your startup applications and their latest updates.</p>
        </div>

        <div className="tracking-summary">
          <span className="tracking-summary-label">Total Applications</span>
          <strong>{applications.length}</strong>
        </div>
      </div>

      <div className="tracking-list">
        {applications.map((application) => (
          <article className="tracking-card" key={application.id}>
            <div className="tracking-card-top">
              <div>
                <h2>{application.startup}</h2>
                <p className="tracking-role">{application.role}</p>
                <p className="tracking-applied">
                  Applied on {application.appliedOn}
                </p>
              </div>

              <span
                className={`tracking-status ${getStatusClass(
                  application.status
                )}`}
              >
                {application.status}
              </span>
            </div>

            <div className="tracking-progress">
              <div className="tracking-progress-heading">
                <h3>Application progress</h3>
                <span>
                  Step {application.progress} of {steps.length}
                </span>
              </div>

              <div className="tracking-steps">
                {steps.map((step, index) => {
                  const stepNumber = index + 1;
                  const isComplete = stepNumber <= application.progress;

                  return (
                    <div
                      className={`tracking-step ${
                        isComplete ? "complete" : ""
                      }`}
                      key={step}
                    >
                      <div className="tracking-step-marker">
                        {isComplete ? "✓" : stepNumber}
                      </div>
                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="tracking-update">
              <span className="tracking-update-icon">i</span>
              <p>{application.note}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="tracking-help">
        <div>
          <h3>Waiting for an update?</h3>
          <p>
            Startups may take some time to review applications. Check back for
            updates.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ApplicationTracking;