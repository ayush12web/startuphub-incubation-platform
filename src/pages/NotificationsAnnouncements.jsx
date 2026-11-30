
import React, { useMemo, useState } from "react";
import "./NotificationsAnnouncements.css";

const initialAnnouncements = [
  {
    id: 1,
    title: "Applications are now open!",
    category: "Application Update",
    audience: "All Students",
    message:
      "StartupHub applications are now open. Students can submit their startup ideas through the Register a Startup section.",
    status: "Published",
    date: "Nov 28, 2026",
  },
  {
    id: 2,
    title: "Upcoming mentorship sessions",
    category: "Mentorship",
    audience: "All Students",
    message:
      "New mentorship sessions will be available next week. Check the Mentorship section to explore available mentors.",
    status: "Published",
    date: "Nov 26, 2026",
  },
  {
    id: 3,
    title: "Document submission reminder",
    category: "Reminder",
    audience: "Applicants",
    message:
      "Please make sure that all required documents are uploaded before submitting your startup application.",
    status: "Draft",
    date: "Nov 25, 2026",
  },
  {
    id: 4,
    title: "Mentor orientation programme",
    category: "Event",
    audience: "Mentors",
    message:
      "A mentor orientation programme will be organised to explain the mentorship process and platform features.",
    status: "Scheduled",
    date: "Nov 24, 2026",
  },
];

const emptyForm = {
  title: "",
  category: "General",
  audience: "Everyone",
  message: "",
};

function NotificationIcon({ type }) {
  const icons = {
    bell: "♧",
    users: "♙",
    published: "✓",
    draft: "✎",
    scheduled: "◷",
  };

  return <span className="na-icon-symbol">{icons[type] || "•"}</span>;
}

function NotificationStat({ label, value, type, color }) {
  return (
    <div className="na-stat-card">
      <div className={`na-stat-icon ${color}`}>
        <NotificationIcon type={type} />
      </div>
      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`na-status na-status-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

export default function NotificationsAnnouncements() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  const publishedCount = announcements.filter(
    (item) => item.status === "Published"
  ).length;

  const draftCount = announcements.filter(
    (item) => item.status === "Draft"
  ).length;

  const scheduledCount = announcements.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.audience.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [announcements, search, filter]);

  const openNewForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (announcement) => {
    setEditingId(announcement.id);
    setForm({
      title: announcement.title,
      category: announcement.category,
      audience: announcement.audience,
      message: announcement.message,
    });
    setShowForm(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const saveAnnouncement = (status) => {
    if (!form.title.trim() || !form.message.trim()) {
      alert("Please enter both a title and a message.");
      return;
    }

    if (editingId) {
      setAnnouncements((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                status,
                date: new Date().toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }),
              }
            : item
        )
      );
    } else {
      const newAnnouncement = {
        id: Date.now(),
        ...form,
        status,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };

      setAnnouncements((previous) => [newAnnouncement, ...previous]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const deleteAnnouncement = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this announcement?"
    );

    if (!confirmed) return;

    setAnnouncements((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div className="na-page">
      <div className="na-page-heading">
        <div>
          <span className="na-eyebrow">COMMUNICATION CENTRE</span>
          <h1>Notifications & Announcements</h1>
          <p>
            Create announcements and keep your StartupHub community informed.
          </p>
        </div>

        <button className="na-primary-btn" onClick={openNewForm}>
          <span>＋</span> Create Announcement
        </button>
      </div>

      <div className="na-stats-grid">
        <NotificationStat
          label="Total Announcements"
          value={announcements.length}
          type="bell"
          color="purple"
        />
        <NotificationStat
          label="Published"
          value={publishedCount}
          type="published"
          color="green"
        />
        <NotificationStat
          label="Drafts"
          value={draftCount}
          type="draft"
          color="orange"
        />
        <NotificationStat
          label="Scheduled"
          value={scheduledCount}
          type="scheduled"
          color="blue"
        />
      </div>

      {showForm && (
        <div className="na-form-card">
          <div className="na-form-heading">
            <div>
              <h2>{editingId ? "Edit Announcement" : "Create Announcement"}</h2>
              <p>
                Fill in the details below to prepare your announcement.
              </p>
            </div>
            <button className="na-close-btn" onClick={closeForm}>
              ×
            </button>
          </div>

          <div className="na-form-grid">
            <div className="na-field na-field-full">
              <label>Announcement Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter announcement title"
              />
            </div>

            <div className="na-field">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>General</option>
                <option>Application Update</option>
                <option>Mentorship</option>
                <option>Reminder</option>
                <option>Event</option>
                <option>Important Notice</option>
              </select>
            </div>

            <div className="na-field">
              <label>Target Audience</label>
              <select
                name="audience"
                value={form.audience}
                onChange={handleChange}
              >
                <option>Everyone</option>
                <option>All Students</option>
                <option>Applicants</option>
                <option>Mentors</option>
                <option>Administrators</option>
              </select>
            </div>

            <div className="na-field na-field-full">
              <label>Announcement Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your announcement here..."
                rows="5"
              />
            </div>
          </div>

          <div className="na-form-actions">
            <button className="na-secondary-btn" onClick={closeForm}>
              Cancel
            </button>
            <button
              className="na-draft-btn"
              onClick={() => saveAnnouncement("Draft")}
            >
              Save as Draft
            </button>
            <button
              className="na-primary-btn"
              onClick={() => saveAnnouncement("Published")}
            >
              {editingId ? "Update & Publish" : "Publish Announcement"}
            </button>
          </div>
        </div>
      )}

      <div className="na-list-card">
        <div className="na-list-heading">
          <div>
            <h2>All Announcements</h2>
            <p>Manage and review your community announcements.</p>
          </div>
        </div>

        <div className="na-toolbar">
          <div className="na-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search announcements..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="na-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </div>

        <div className="na-table-wrapper">
          <table className="na-table">
            <thead>
              <tr>
                <th>ANNOUNCEMENT</th>
                <th>CATEGORY</th>
                <th>AUDIENCE</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredAnnouncements.length > 0 ? (
                filteredAnnouncements.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="na-title-cell">
                        <strong>{item.title}</strong>
                        <span>
                          {item.message.length > 65
                            ? `${item.message.slice(0, 65)}...`
                            : item.message}
                        </span>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td>{item.audience}</td>
                    <td>{item.date}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td>
                      <div className="na-actions">
                        <button
                          title="View"
                          onClick={() => setSelectedAnnouncement(item)}
                        >
                          View
                        </button>
                        <button
                          title="Edit"
                          onClick={() => openEditForm(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="na-delete-action"
                          title="Delete"
                          onClick={() => deleteAnnouncement(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="na-empty">
                    No announcements found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="na-table-footer">
          Showing {filteredAnnouncements.length} of {announcements.length}{" "}
          announcements
        </div>
      </div>

      {selectedAnnouncement && (
        <div
          className="na-modal-overlay"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="na-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="na-modal-heading">
              <div>
                <span className="na-eyebrow">ANNOUNCEMENT DETAILS</span>
                <h2>{selectedAnnouncement.title}</h2>
              </div>
              <button
                className="na-close-btn"
                onClick={() => setSelectedAnnouncement(null)}
              >
                ×
              </button>
            </div>

            <div className="na-modal-meta">
              <StatusBadge status={selectedAnnouncement.status} />
              <span>{selectedAnnouncement.category}</span>
              <span>{selectedAnnouncement.date}</span>
            </div>

            <div className="na-modal-section">
              <label>Target Audience</label>
              <p>{selectedAnnouncement.audience}</p>
            </div>

            <div className="na-modal-section">
              <label>Message</label>
              <p>{selectedAnnouncement.message}</p>
            </div>

            <div className="na-modal-actions">
              <button
                className="na-secondary-btn"
                onClick={() => setSelectedAnnouncement(null)}
              >
                Close
              </button>
              <button
                className="na-primary-btn"
                onClick={() => {
                  openEditForm(selectedAnnouncement);
                  setSelectedAnnouncement(null);
                }}
              >
                Edit Announcement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
