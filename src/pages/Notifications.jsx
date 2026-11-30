
import React, { useState } from "react";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "Application shortlisted!",
    message:
      "Your application for Frontend Developer Intern at NexaTech has been shortlisted.",
    category: "Applications",
    time: "10 minutes ago",
    date: "Today",
    icon: "✓",
    color: "green",
    unread: true,
  },
  {
    id: 2,
    title: "Mentorship request sent",
    message:
      "Your mentorship session request has been sent successfully. You will be notified when the mentor responds.",
    category: "Mentorship",
    time: "2 hours ago",
    date: "Today",
    icon: "✦",
    color: "purple",
    unread: true,
  },
  {
    id: 3,
    title: "New startup opportunity",
    message:
      "A new startup opportunity matching your interests is now available on StartupHub.",
    category: "Opportunities",
    time: "Yesterday",
    date: "Yesterday",
    icon: "↗",
    color: "blue",
    unread: true,
  },
  {
    id: 4,
    title: "Profile updated",
    message:
      "Your student profile information has been updated successfully.",
    category: "Account",
    time: "2 days ago",
    date: "Earlier",
    icon: "◎",
    color: "orange",
    unread: false,
  },
  {
    id: 5,
    title: "Application under review",
    message:
      "Your application for Marketing Intern at EcoSphere is currently under review.",
    category: "Applications",
    time: "3 days ago",
    date: "Earlier",
    icon: "◷",
    color: "yellow",
    unread: false,
  },
  {
    id: 6,
    title: "Welcome to StartupHub!",
    message:
      "Welcome aboard! Explore startups, connect with mentors, and discover new opportunities.",
    category: "Announcements",
    time: "5 days ago",
    date: "Earlier",
    icon: "★",
    color: "pink",
    unread: false,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === "Unread") return notification.unread;
    if (activeFilter === "Read") return !notification.unread;
    return true;
  });

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filters = ["All", "Unread", "Read"];

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <span className="notifications-eyebrow">STUDENT PORTAL</span>
          <h1>Notifications</h1>
          <p>
            Stay updated with your applications, opportunities, and activities.
          </p>
        </div>

        <div className="notification-count-card">
          <span>Unread notifications</span>
          <strong>{unreadCount}</strong>
        </div>
      </div>

      <div className="notifications-toolbar">
        <div className="notification-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`notification-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              {filter === "Unread" && unreadCount > 0 && (
                <span className="filter-count">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="notification-actions">
          <button
            className="mark-all-button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </button>
          <button
            className="clear-all-button"
            onClick={clearAll}
            disabled={notifications.length === 0}
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="notifications-section">
        <div className="notifications-section-heading">
          <h2>
            {activeFilter === "All"
              ? "All notifications"
              : `${activeFilter} notifications`}
          </h2>
          <span>{filteredNotifications.length} notifications</span>
        </div>

        {filteredNotifications.length === 0 ? (
          <div className="notifications-empty">
            <div className="notifications-empty-icon">♧</div>
            <h3>No notifications found</h3>
            <p>
              {activeFilter === "Unread"
                ? "You're all caught up! There are no unread notifications."
                : activeFilter === "Read"
                ? "You don't have any read notifications yet."
                : "Your notifications will appear here."}
            </p>
          </div>
        ) : (
          <div className="notifications-list">
            {filteredNotifications.map((notification) => (
              <article
                className={`notification-card ${
                  notification.unread ? "unread" : ""
                }`}
                key={notification.id}
              >
                <div
                  className={`notification-icon ${notification.color}`}
                >
                  {notification.icon}
                </div>

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>{notification.title}</h3>
                    {notification.unread && (
                      <span className="notification-new">NEW</span>
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <div className="notification-meta">
                    <span>{notification.category}</span>
                    <span className="notification-meta-dot">•</span>
                    <span>{notification.time}</span>
                  </div>
                </div>

                <div className="notification-card-actions">
                  {notification.unread && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      title="Mark as read"
                    >
                      Mark read
                    </button>
                  )}

                  <button
                    className="notification-delete"
                    onClick={() => deleteNotification(notification.id)}
                    title="Delete notification"
                  >
                    ×
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="notifications-footer">
        <span>✦</span>
        You're all set! We'll keep you updated on your StartupHub journey.
      </div>
    </div>
  );
}

export default Notifications;
