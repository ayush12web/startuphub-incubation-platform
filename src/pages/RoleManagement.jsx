import React, { useState } from "react";
import "./RoleManagement.css";

const initialRoles = [
  {
    id: 1,
    name: "Administrator",
    description: "Full access to manage the StartupHub platform.",
    users: 2,
    type: "System",
    permissions: [
      "Dashboard",
      "Student Management",
      "Startup Management",
      "Application Management",
      "Eligibility & Screening",
      "Evaluation & Review",
      "Mentorship Management",
      "Notifications & Announcements",
      "Reports & Analytics",
      "Role Management",
      "Settings",
    ],
  },
  {
    id: 2,
    name: "Student",
    description: "Access to student features and startup applications.",
    users: 1248,
    type: "System",
    permissions: [
      "Student Dashboard",
      "Register Startup",
      "Explore Startups",
      "My Applications",
      "My Documents",
      "Mentorship",
    ],
  },
  {
    id: 3,
    name: "Mentor",
    description: "Access to assigned startups and mentorship activities.",
    users: 28,
    type: "System",
    permissions: ["Mentor Dashboard", "Assigned Startups", "Mentorship Sessions"],
  },
  {
    id: 4,
    name: "Application Reviewer",
    description: "Reviews and evaluates startup applications.",
    users: 6,
    type: "Custom",
    permissions: [
      "Dashboard",
      "Application Management",
      "Eligibility & Screening",
      "Evaluation & Review",
    ],
  },
];

const availablePermissions = [
  "Dashboard",
  "Student Management",
  "Startup Management",
  "Application Management",
  "Eligibility & Screening",
  "Evaluation & Review",
  "Mentorship Management",
  "Notifications & Announcements",
  "Reports & Analytics",
  "Role Management",
  "Settings",
];

const emptyRole = {
  name: "",
  description: "",
  permissions: [],
};

function RoleStatus({ type }) {
  return (
    <span className={`rm-role-type rm-role-type-${type.toLowerCase()}`}>
      {type}
    </span>
  );
}

function RoleIcon() {
  return <span className="rm-role-icon">♙</span>;
}

export default function RoleManagement() {
  const [roles, setRoles] = useState(initialRoles);
  const [selectedRole, setSelectedRole] = useState(null);
  const [form, setForm] = useState(emptyRole);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filteredRoles = roles.filter((role) => {
    const term = search.toLowerCase();
    return (
      role.name.toLowerCase().includes(term) ||
      role.description.toLowerCase().includes(term)
    );
  });

  const totalUsers = roles.reduce((sum, role) => sum + role.users, 0);
  const customRoles = roles.filter((role) => role.type === "Custom").length;

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyRole);
    setShowForm(true);
  };

  const openEditForm = (role) => {
    setEditingId(role.id);
    setForm({
      name: role.name,
      description: role.description,
      permissions: [...role.permissions],
    });
    setShowForm(true);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const togglePermission = (permission) => {
    setForm((previous) => ({
      ...previous,
      permissions: previous.permissions.includes(permission)
        ? previous.permissions.filter((item) => item !== permission)
        : [...previous.permissions, permission],
    }));
  };

  const saveRole = () => {
    if (!form.name.trim()) {
      alert("Please enter a role name.");
      return;
    }

    if (form.permissions.length === 0) {
      alert("Please select at least one permission.");
      return;
    }

    if (editingId) {
      setRoles((previous) =>
        previous.map((role) =>
          role.id === editingId
            ? {
                ...role,
                name: form.name.trim(),
                description: form.description.trim(),
                permissions: form.permissions,
              }
            : role
        )
      );
    } else {
      setRoles((previous) => [
        ...previous,
        {
          id: Date.now(),
          name: form.name.trim(),
          description: form.description.trim(),
          users: 0,
          type: "Custom",
          permissions: form.permissions,
        },
      ]);
    }

    closeForm();
  };

  const deleteRole = (role) => {
    if (role.type === "System") {
      alert("System roles cannot be deleted.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete the "${role.name}" role?`
    );

    if (!confirmed) return;

    setRoles((previous) => previous.filter((item) => item.id !== role.id));
    setSelectedRole(null);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyRole);
  };

  return (
    <div className="rm-page">
      <div className="rm-page-heading">
        <div>
          <span className="rm-eyebrow">ACCESS CONTROL</span>
          <h1>Role Management</h1>
          <p>Manage platform roles and control access to admin features.</p>
        </div>

        <button className="rm-primary-btn" onClick={openCreateForm}>
          <span>＋</span> Create Role
        </button>
      </div>

      <div className="rm-stats-grid">
        <div className="rm-stat-card">
          <div className="rm-stat-icon purple">♙</div>
          <div>
            <p>Total Roles</p>
            <h2>{roles.length}</h2>
          </div>
        </div>

        <div className="rm-stat-card">
          <div className="rm-stat-icon blue">♧</div>
          <div>
            <p>Users Assigned</p>
            <h2>{totalUsers.toLocaleString()}</h2>
          </div>
        </div>

        <div className="rm-stat-card">
          <div className="rm-stat-icon orange">⚙</div>
          <div>
            <p>Custom Roles</p>
            <h2>{customRoles}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <section className="rm-form-card">
          <div className="rm-section-heading">
            <div>
              <h2>{editingId ? "Edit Role" : "Create New Role"}</h2>
              <p>Set the role details and choose its permissions.</p>
            </div>
            <button className="rm-close-btn" onClick={closeForm}>
              ×
            </button>
          </div>

          <div className="rm-form-fields">
            <div className="rm-field">
              <label>Role Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="Enter role name"
              />
            </div>

            <div className="rm-field">
              <label>Description</label>
              <input
                name="description"
                value={form.description}
                onChange={handleFormChange}
                placeholder="Briefly describe this role"
              />
            </div>
          </div>

          <div className="rm-permissions-heading">
            <div>
              <h3>Permissions</h3>
              <p>Select the sections this role can access.</p>
            </div>
            <span>{form.permissions.length} selected</span>
          </div>

          <div className="rm-permissions-grid">
            {availablePermissions.map((permission) => (
              <label className="rm-permission-option" key={permission}>
                <input
                  type="checkbox"
                  checked={form.permissions.includes(permission)}
                  onChange={() => togglePermission(permission)}
                />
                <span>{permission}</span>
              </label>
            ))}
          </div>

          <div className="rm-form-actions">
            <button className="rm-secondary-btn" onClick={closeForm}>
              Cancel
            </button>
            <button className="rm-primary-btn" onClick={saveRole}>
              {editingId ? "Save Changes" : "Create Role"}
            </button>
          </div>
        </section>
      )}

      <section className="rm-list-card">
        <div className="rm-section-heading">
          <div>
            <h2>Platform Roles</h2>
            <p>Review roles and their assigned permissions.</p>
          </div>
        </div>

        <div className="rm-toolbar">
          <div className="rm-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search roles..."
            />
          </div>
        </div>

        <div className="rm-table-wrapper">
          <table className="rm-table">
            <thead>
              <tr>
                <th>ROLE</th>
                <th>TYPE</th>
                <th>USERS</th>
                <th>PERMISSIONS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoles.length > 0 ? (
                filteredRoles.map((role) => (
                  <tr key={role.id}>
                    <td>
                      <div className="rm-role-cell">
                        <RoleIcon />
                        <div>
                          <strong>{role.name}</strong>
                          <span>{role.description}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <RoleStatus type={role.type} />
                    </td>
                    <td>{role.users.toLocaleString()}</td>
                    <td>
                      <button
                        className="rm-permission-count"
                        onClick={() => setSelectedRole(role)}
                      >
                        {role.permissions.length} permissions
                      </button>
                    </td>
                    <td>
                      <div className="rm-actions">
                        <button onClick={() => setSelectedRole(role)}>
                          View
                        </button>
                        <button onClick={() => openEditForm(role)}>
                          Edit
                        </button>
                        {role.type === "Custom" && (
                          <button
                            className="rm-delete-action"
                            onClick={() => deleteRole(role)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="rm-empty">
                    No roles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="rm-table-footer">
          Showing {filteredRoles.length} of {roles.length} roles
        </div>
      </section>

      {selectedRole && (
        <div
          className="rm-modal-overlay"
          onClick={() => setSelectedRole(null)}
        >
          <div className="rm-modal" onClick={(event) => event.stopPropagation()}>
            <div className="rm-section-heading">
              <div>
                <span className="rm-eyebrow">ROLE DETAILS</span>
                <h2>{selectedRole.name}</h2>
                <p>{selectedRole.description}</p>
              </div>
              <button
                className="rm-close-btn"
                onClick={() => setSelectedRole(null)}
              >
                ×
              </button>
            </div>

            <div className="rm-modal-meta">
              <RoleStatus type={selectedRole.type} />
              <span>{selectedRole.users.toLocaleString()} users assigned</span>
            </div>

            <h3 className="rm-modal-subtitle">Assigned Permissions</h3>
            <div className="rm-modal-permissions">
              {selectedRole.permissions.map((permission) => (
                <span key={permission}>{permission}</span>
              ))}
            </div>

            <div className="rm-modal-actions">
              <button
                className="rm-secondary-btn"
                onClick={() => setSelectedRole(null)}
              >
                Close
              </button>
              <button
                className="rm-primary-btn"
                onClick={() => {
                  openEditForm(selectedRole);
                  setSelectedRole(null);
                }}
              >
                Edit Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}