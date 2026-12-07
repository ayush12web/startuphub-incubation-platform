
import React, { useState } from "react";
import "./MentorNotifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "New mentorship session scheduled",
    message: "Ananya Rao from EcoLoop has scheduled a business model discussion with you.",
    category: "Sessions",
    date: "Dec 4, 2026",
    time: "10:30 AM",
    read: false,
    icon: "📅",
  },
  {
    id: 2,
    title: "Startup progress updated",
    message: "MediSync AI has submitted a new progress update for your review.",
    category: "Startups",
    date: "Dec 3, 2026",
    time: "04:15 PM",
    read: false,
    icon: "🚀",
  },
  {
    id: 3,
    title: "Evaluation reminder",
    message: "You have pending startup evaluations that need your attention.",
    category: "Reminders",
    date: "Dec 3, 2026",
    time: "11:00 AM",
    read: false,
    icon: "🔔",
  },
  {
    id: 4,
    title: "New message received",
    message: "Arjun Mehta from MediSync AI sent you a message.",
    category: "Messages",
    date: "Dec 2, 2026",
    time: "02:45 PM",
    read: true,
    icon: "💬",
  },
  {
    id: 5,
    title: "Mentorship session completed",
    message: "Your mentorship session with FarmFlow has been marked as completed.",
    category: "Sessions",
    date: "Dec 2, 2026",
    time: "12:30 PM",
    read: true,
    icon: "✅",
  },
  {
    id: 6,
    title: "Platform announcement",
    message: "The StartupHub mentor review guidelines have been updated.",
    category: "Announcements",
    date: "Dec 1, 2026",
    time: "09:00 AM",
    read: true,
    icon: "📢",
  },
];

function MentorNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");
  const [selectedNotification, setSelectedNotification] = useState(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "Unread") return !notification.read;
    if (filter === "Read") return notification.read;
    if (filter !== "All") return notification.category === filter;
    return true;
  });

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );

    setSelectedNotification((previous) =>
      previous && previous.id === id
        ? { ...previous, read: true }
        : previous
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const openNotification = (notification) => {
    setSelectedNotification(notification);
    markAsRead(notification.id);
  };

  return (
    <div className="mn-page">
      <div className="mn-heading">
        <div>
          <span className="mn-eyebrow">MENTOR WORKSPACE</span>
          <h1>Notifications</h1>
          <p>Stay updated with your startups, sessions and platform activities.</p>
        </div>

        <button
          className="mn-mark-all-btn"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          Mark all as read
        </button>
      </div>

      <div className="mn-stats">
        <div className="mn-stat-card">
          <span>Total Notifications</span>
          <h2>{notifications.length}</h2>
          <small>All your updates</small>
        </div>

        <div className="mn-stat-card">
          <span>Unread</span>
          <h2>{unreadCount}</h2>
          <small>Need your attention</small>
        </div>

        <div className="mn-stat-card">
          <span>Read</span>
          <h2>{notifications.length - unreadCount}</h2>
          <small>Already viewed</small>
        </div>
      </div>

      <div className="mn-content-card">
        <div className="mn-content-heading">
          <div>
            <h2>All Notifications</h2>
            <p>Click a notification to view its details.</p>
          </div>
          {unreadCount > 0 && (
            <span className="mn-unread-count">
              {unreadCount} new
            </span>
          )}
        </div>

        <div className="mn-filters">
          {["All", "Unread", "Read", "Sessions", "Startups", "Messages", "Reminders", "Announcements"].map(
            (item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="mn-list">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`mn-notification ${
                notification.read ? "read" : "unread"
              }`}
              onClick={() => openNotification(notification)}
            >
              <div className="mn-notification-icon">
                {notification.icon}
              </div>

              <div className="mn-notification-content">
                <div className="mn-notification-title-row">
                  <h3>{notification.title}</h3>
                  {!notification.read && (
                    <span className="mn-new-dot" />
                  )}
                </div>

                <p>{notification.message}</p>

                <div className="mn-notification-meta">
                  <span>{notification.category}</span>
                  <span>{notification.date}</span>
                  <span>{notification.time}</span>
                </div>
              </div>

              {!notification.read && (
                <button
                  className="mn-read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    markAsRead(notification.id);
                  }}
                >
                  Mark read
                </button>
              )}
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="mn-empty">
              <span>🔔</span>
              <h3>No notifications found</h3>
              <p>There are no notifications in this category.</p>
            </div>
          )}
        </div>
      </div>

      {selectedNotification && (
        <div
          className="mn-overlay"
          onClick={() => setSelectedNotification(null)}
        >
          <div
            className="mn-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mn-modal-heading">
              <span className="mn-modal-icon">
                {selectedNotification.icon}
              </span>

              <button
                className="mn-close"
                onClick={() => setSelectedNotification(null)}
              >
                ×
              </button>
            </div>

            <span className="mn-eyebrow">
              {selectedNotification.category}
            </span>

            <h2>{selectedNotification.title}</h2>
            <p>{selectedNotification.message}</p>

            <div className="mn-modal-date">
              {selectedNotification.date} · {selectedNotification.time}
            </div>

            <button
              className="mn-modal-close-btn"
              onClick={() => setSelectedNotification(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentorNotifications;
