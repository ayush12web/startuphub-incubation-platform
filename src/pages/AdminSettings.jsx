import React, { useState } from "react";
import "./AdminSettings.css";

const initialSettings = {
  platformName: "StartupHub",
  supportEmail: "support@startuphub.com",
  applicationReviewPeriod: "14",
  maintenanceMode: false,
  emailNotifications: true,
  applicationAlerts: true,
  mentorshipAlerts: false,
  weeklyReport: true,
  twoFactor: false,
};

export default function AdminSettings({
  platformName,
  onSavePlatformName,
}) {
  const [settings, setSettings] = useState({
    ...initialSettings,
    platformName: platformName || initialSettings.platformName,
  });

  const [savedMessage, setSavedMessage] = useState("");
  const [adminName, setAdminName] = useState("Admin User");
  const [adminEmail, setAdminEmail] = useState("admin@startuphub.com");

  const updateSetting = (name, value) => {
    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSavedMessage("");
  };

  const handleSave = () => {
    const updatedPlatformName =
      settings.platformName.trim() || initialSettings.platformName;

    setSettings((previous) => ({
      ...previous,
      platformName: updatedPlatformName,
    }));

    onSavePlatformName?.(updatedPlatformName);
    setSavedMessage("Settings saved for this session.");
  };

  const handleReset = () => {
    setSettings(initialSettings);
    onSavePlatformName?.(initialSettings.platformName);
    setAdminName("Admin User");
    setAdminEmail("admin@startuphub.com");
    setSavedMessage("");
  };

  return (
    <div className="as-page">
      <div className="as-page-heading">
        <div>
          <span className="as-eyebrow">PLATFORM CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Manage your platform preferences and administrator account.</p>
        </div>
      </div>

      {savedMessage && (
        <div className="as-success-message">
          <span>✓</span>
          {savedMessage}
        </div>
      )}

      <div className="as-settings-layout">
        <aside className="as-settings-nav">
          <div className="as-settings-nav-title">Settings Menu</div>

          <a href="#as-general" className="as-nav-link active">
            <span>⚙</span> General
          </a>

          <a href="#as-profile" className="as-nav-link">
            <span>♙</span> Admin Profile
          </a>

          <a href="#as-notifications" className="as-nav-link">
            <span>♧</span> Notifications
          </a>

          <a href="#as-security" className="as-nav-link">
            <span>⌑</span> Security
          </a>
        </aside>

        <div className="as-settings-content">
          <section className="as-settings-card" id="as-general">
            <div className="as-card-heading">
              <div className="as-heading-icon purple">⚙</div>
              <div>
                <h2>General Settings</h2>
                <p>Configure basic information and platform behaviour.</p>
              </div>
            </div>

            <div className="as-fields-grid">
              <div className="as-field">
                <label htmlFor="as-platform-name">Platform Name</label>
                <input
                  id="as-platform-name"
                  value={settings.platformName}
                  onChange={(event) =>
                    updateSetting("platformName", event.target.value)
                  }
                />
              </div>

              <div className="as-field">
                <label htmlFor="as-support-email">Support Email</label>
                <input
                  id="as-support-email"
                  type="email"
                  value={settings.supportEmail}
                  onChange={(event) =>
                    updateSetting("supportEmail", event.target.value)
                  }
                />
              </div>

              <div className="as-field">
                <label htmlFor="as-review-period">
                  Application Review Period (days)
                </label>
                <input
                  id="as-review-period"
                  type="number"
                  min="1"
                  value={settings.applicationReviewPeriod}
                  onChange={(event) =>
                    updateSetting(
                      "applicationReviewPeriod",
                      event.target.value
                    )
                  }
                />
              </div>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Maintenance Mode</strong>
                <p>
                  Temporarily indicate that the platform is under maintenance.
                </p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(event) =>
                    updateSetting("maintenanceMode", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>
          </section>

          <section className="as-settings-card" id="as-profile">
            <div className="as-card-heading">
              <div className="as-heading-icon blue">♙</div>
              <div>
                <h2>Administrator Profile</h2>
                <p>Update the administrator account information shown here.</p>
              </div>
            </div>

            <div className="as-profile-banner">
              <div className="as-avatar">AU</div>
              <div>
                <strong>{adminName || "Admin User"}</strong>
                <span>Platform Administrator</span>
              </div>
            </div>

            <div className="as-fields-grid">
              <div className="as-field">
                <label htmlFor="as-admin-name">Full Name</label>
                <input
                  id="as-admin-name"
                  value={adminName}
                  onChange={(event) => {
                    setAdminName(event.target.value);
                    setSavedMessage("");
                  }}
                />
              </div>

              <div className="as-field">
                <label htmlFor="as-admin-email">Email Address</label>
                <input
                  id="as-admin-email"
                  type="email"
                  value={adminEmail}
                  onChange={(event) => {
                    setAdminEmail(event.target.value);
                    setSavedMessage("");
                  }}
                />
              </div>
            </div>
          </section>

          <section className="as-settings-card" id="as-notifications">
            <div className="as-card-heading">
              <div className="as-heading-icon orange">♧</div>
              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which updates the administrator receives.</p>
              </div>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive platform updates through email.</p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(event) =>
                    updateSetting("emailNotifications", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Application Alerts</strong>
                <p>Get notified when applications are submitted or updated.</p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.applicationAlerts}
                  onChange={(event) =>
                    updateSetting("applicationAlerts", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Mentorship Alerts</strong>
                <p>Receive updates about mentor assignments and sessions.</p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.mentorshipAlerts}
                  onChange={(event) =>
                    updateSetting("mentorshipAlerts", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Weekly Report</strong>
                <p>Receive a weekly summary of platform activity.</p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.weeklyReport}
                  onChange={(event) =>
                    updateSetting("weeklyReport", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>
          </section>

          <section className="as-settings-card" id="as-security">
            <div className="as-card-heading">
              <div className="as-heading-icon green">⌑</div>
              <div>
                <h2>Security</h2>
                <p>Manage basic administrator security preferences.</p>
              </div>
            </div>

            <div className="as-setting-row">
              <div>
                <strong>Two-Factor Authentication</strong>
                <p>
                  Show the preference for requiring an additional sign-in step.
                </p>
              </div>

              <label className="as-switch">
                <input
                  type="checkbox"
                  checked={settings.twoFactor}
                  onChange={(event) =>
                    updateSetting("twoFactor", event.target.checked)
                  }
                />
                <span className="as-switch-track" />
              </label>
            </div>

            <div className="as-security-note">
              <span>ⓘ</span>
              <p>
                Password changes and two-factor authentication will need to be
                connected to the authentication backend before they take effect.
              </p>
            </div>
          </section>

          <div className="as-bottom-actions">
            <button className="as-reset-btn" onClick={handleReset}>
              Reset Changes
            </button>

            <button className="as-save-btn" onClick={handleSave}>
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}