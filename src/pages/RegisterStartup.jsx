import { useState } from "react";
import "./RegisterStartup.css";

export default function RegisterStartup({ onBack, onSubmit }) {
  const [form, setForm] = useState({
    startupName: "",
    category: "",
    stage: "",
    problem: "",
    solution: "",
    teamSize: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (onSubmit) {
      onSubmit(form);
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="rs-page">
        <div className="rs-success">
          <div className="rs-success-icon">✓</div>
          <h2>Startup details saved!</h2>
          <p>
            Your form has been completed. It is currently saved only in this
            page's state; database submission will be connected later.
          </p>
          <button className="rs-primary" onClick={onBack}>
            Back to Dashboard
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rs-page">
      <button className="rs-back" type="button" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <div className="rs-heading">
        <span className="rs-eyebrow">STARTUP APPLICATION</span>
        <h1>Register your startup</h1>
        <p>
          Tell us about your idea and the problem you want to solve. You can
          complete the details below.
        </p>
      </div>

      <form className="rs-form" onSubmit={handleSubmit}>
        <div className="rs-section-heading">
          <span>01</span>
          <div>
            <h2>Basic information</h2>
            <p>Start with the name and category of your venture.</p>
          </div>
        </div>

        <div className="rs-field">
          <label htmlFor="startupName">Startup name *</label>
          <input
            id="startupName"
            name="startupName"
            value={form.startupName}
            onChange={handleChange}
            placeholder="Enter your startup name"
            required
          />
        </div>

        <div className="rs-two-columns">
          <div className="rs-field">
            <label htmlFor="category">Startup category *</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Environment">Environment</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Social Impact">Social Impact</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="rs-field">
            <label htmlFor="stage">Current stage *</label>
            <select
              id="stage"
              name="stage"
              value={form.stage}
              onChange={handleChange}
              required
            >
              <option value="">Select a stage</option>
              <option value="Idea">Idea</option>
              <option value="Research">Research</option>
              <option value="Prototype">Prototype</option>
              <option value="MVP">MVP</option>
              <option value="Launched">Launched</option>
            </select>
          </div>
        </div>

        <div className="rs-field">
          <label htmlFor="teamSize">Team size *</label>
          <input
            id="teamSize"
            name="teamSize"
            type="number"
            min="1"
            value={form.teamSize}
            onChange={handleChange}
            placeholder="Number of team members"
            required
          />
        </div>

        <div className="rs-section-heading rs-section-spaced">
          <span>02</span>
          <div>
            <h2>Your idea</h2>
            <p>Explain the problem and how your startup plans to solve it.</p>
          </div>
        </div>

        <div className="rs-field">
          <label htmlFor="problem">Problem statement *</label>
          <textarea
            id="problem"
            name="problem"
            value={form.problem}
            onChange={handleChange}
            placeholder="What problem are you trying to solve?"
            rows="4"
            required
          />
        </div>

        <div className="rs-field">
          <label htmlFor="solution">Proposed solution *</label>
          <textarea
            id="solution"
            name="solution"
            value={form.solution}
            onChange={handleChange}
            placeholder="How will your startup solve this problem?"
            rows="4"
            required
          />
        </div>

        <div className="rs-form-footer">
          <p>* Required fields</p>
          <div>
            <button className="rs-secondary" type="button" onClick={onBack}>
              Cancel
            </button>
            <button className="rs-primary" type="submit">
              Submit startup details →
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}