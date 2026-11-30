import React, { useRef, useState } from "react";
import "./MyDocuments.css";

const initialDocuments = [
  {
    id: 1,
    name: "Resume.pdf",
    type: "Resume",
    size: "245 KB",
    updated: "20 Nov 2026",
  },
  {
    id: 2,
    name: "Academic Certificate.pdf",
    type: "Certificate",
    size: "510 KB",
    updated: "18 Nov 2026",
  },
  {
    id: 3,
    name: "Portfolio.pdf",
    type: "Portfolio",
    size: "1.2 MB",
    updated: "15 Nov 2026",
  },
];

function MyDocuments() {
  const [documents, setDocuments] = useState(initialDocuments);
  const fileInputRef = useRef(null);

  const handleUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const newDocuments = files.map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      name: file.name,
      type: file.type.includes("pdf") ? "PDF Document" : "Uploaded File",
      size:
        file.size < 1024 * 1024
          ? `${Math.max(1, Math.round(file.size / 1024))} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      updated: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    }));

    setDocuments((current) => [...newDocuments, ...current]);
    event.target.value = "";
  };

  const handleRemove = (id) => {
    setDocuments((current) => current.filter((document) => document.id !== id));
  };

  return (
    <div className="documents-page">
      <div className="documents-header">
        <div>
          <span className="documents-eyebrow">STUDENT PORTAL</span>
          <h1>My Documents</h1>
          <p>Keep your important application documents organized in one place.</p>
        </div>

        <button
          className="documents-upload-button"
          onClick={() => fileInputRef.current?.click()}
        >
          + Upload Document
        </button>

        <input
          ref={fileInputRef}
          className="documents-file-input"
          type="file"
          multiple
          onChange={handleUpload}
        />
      </div>

      <div className="documents-info">
        <div className="documents-info-icon">i</div>
        <p>
          Upload resumes, certificates, portfolios, or other files you may need
          for startup applications. Files are currently kept only in this page
          while it remains open.
        </p>
      </div>

      <div className="documents-section-heading">
        <div>
          <h2>Your Documents</h2>
          <p>{documents.length} document(s)</p>
        </div>
      </div>

      {documents.length === 0 ? (
        <div className="documents-empty">
          <div className="documents-empty-icon">▤</div>
          <h3>No documents uploaded yet</h3>
          <p>Upload a document to get started.</p>
          <button
            className="documents-secondary-button"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload your first document
          </button>
        </div>
      ) : (
        <div className="documents-list">
          {documents.map((document) => (
            <article className="document-card" key={document.id}>
              <div className="document-file-icon">PDF</div>

              <div className="document-details">
                <h3>{document.name}</h3>
                <p>
                  {document.type} · {document.size}
                </p>
                <span>Added {document.updated}</span>
              </div>

              <button
                className="document-remove-button"
                onClick={() => handleRemove(document.id)}
                aria-label={`Remove ${document.name}`}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyDocuments;