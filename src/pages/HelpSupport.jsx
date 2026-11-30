
import React, { useState } from "react";
import "./HelpSupport.css";

const faqs = [
  {
    question: "How do I register my startup?",
    answer:
      "Go to Register a Startup from your dashboard, fill in your startup details, add the required information, and submit your registration.",
    category: "Startups",
  },
  {
    question: "How can I apply for startup opportunities?",
    answer:
      "Visit Explore Startups, browse the available opportunities, select a startup, and follow its application instructions.",
    category: "Applications",
  },
  {
    question: "Where can I track my applications?",
    answer:
      "Open Application Tracking from your dashboard to check the current status and progress of your submitted applications.",
    category: "Applications",
  },
  {
    question: "How can I update my profile?",
    answer:
      "Open My Profile from the sidebar. You can update your personal information, skills, interests, and other profile details.",
    category: "Account",
  },
  {
    question: "How do I connect with a mentor?",
    answer:
      "Visit the Mentorship section, browse the available mentors, and click Request Session to send a mentorship request.",
    category: "Mentorship",
  },
  {
    question: "Can I upload my resume and certificates?",
    answer:
      "Yes! Visit My Documents to upload and manage your resume, certificates, portfolio, and other application documents.",
    category: "Documents",
  },
  {
    question: "How will I receive important updates?",
    answer:
      "Visit the Notifications section to view application updates, mentorship notifications, and other announcements.",
    category: "Account",
  },
];

function HelpSupport() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [category, setCategory] = useState("General");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = faqs.filter((faq) => {
    const search = searchTerm.toLowerCase();

    return (
      faq.question.toLowerCase().includes(search) ||
      faq.answer.toLowerCase().includes(search) ||
      faq.category.toLowerCase().includes(search)
    );
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!subject.trim() || !message.trim()) {
      return;
    }

    setSubmitted(true);
    setSubject("");
    setMessage("");
    setCategory("General");
  };

  return (
    <div className="help-page">
      <div className="help-header">
        <div>
          <span className="help-eyebrow">STUDENT PORTAL</span>
          <h1>Help & Support</h1>
          <p>
            Need assistance? Find answers or get in touch with our support team.
          </p>
        </div>

        <div className="help-header-icon">?</div>
      </div>

      <section className="help-hero">
        <div>
          <span>WE'RE HERE TO HELP</span>
          <h2>How can we help you today?</h2>
          <p>
            Search our help centre or browse frequently asked questions to
            find the answers you need.
          </p>
        </div>

        <div className="help-hero-decoration">✦</div>
      </section>

      <section className="help-faq-section">
        <div className="help-section-heading">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions.</p>
          </div>
        </div>

        <div className="help-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for a question..."
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setOpenFaq(null);
            }}
          />
        </div>

        <div className="help-faq-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div className="help-faq-item" key={faq.question}>
                <button
                  className="help-faq-question"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  <span className="help-faq-toggle">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="help-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="help-no-results">
              <h3>No matching questions found</h3>
              <p>Try searching with different keywords.</p>
            </div>
          )}
        </div>
      </section>

      <section className="help-contact-section">
        <div className="help-contact-heading">
          <span>CONTACT US</span>
          <h2>Still need help?</h2>
          <p>
            Send us your question or issue. Our support team will be happy to
            assist you.
          </p>
        </div>

        <form className="help-contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="help-success-message">
              ✓ Your support request has been submitted successfully!
            </div>
          )}

          <div className="help-form-group">
            <label htmlFor="help-category">Issue Category</label>
            <select
              id="help-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="General">General Query</option>
              <option value="Account">Account & Profile</option>
              <option value="Startups">Startup Registration</option>
              <option value="Applications">Applications</option>
              <option value="Mentorship">Mentorship</option>
              <option value="Technical">Technical Issue</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="help-form-group">
            <label htmlFor="help-subject">Subject</label>
            <input
              id="help-subject"
              type="text"
              placeholder="Enter the subject of your query"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
            />
          </div>

          <div className="help-form-group">
            <label htmlFor="help-message">Describe your issue</label>
            <textarea
              id="help-message"
              placeholder="Tell us how we can help..."
              rows="5"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </div>

          <button className="help-submit-button" type="submit">
            Submit Support Request →
          </button>
        </form>
      </section>

      <section className="help-contact-cards">
        <div className="help-contact-card">
          <div className="help-contact-icon">✉</div>
          <h3>Email Support</h3>
          <p>For general queries and assistance.</p>
          <span>support@startuphub.example</span>
        </div>

        <div className="help-contact-card">
          <div className="help-contact-icon">◷</div>
          <h3>Support Hours</h3>
          <p>Our usual support availability.</p>
          <span>Monday – Friday, 9 AM – 6 PM</span>
        </div>

        <div className="help-contact-card">
          <div className="help-contact-icon">◎</div>
          <h3>Help Centre</h3>
          <p>Browse FAQs and platform guidance.</p>
          <span>Available anytime</span>
        </div>
      </section>
    </div>
  );
}

export default HelpSupport;
