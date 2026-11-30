
import React, { useMemo, useState } from "react";
import "./AdminUsers.css";

const initialUsers = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@example.com",
    role: "Student",
    joined: "Nov 26, 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Riya Das",
    email: "riya@example.com",
    role: "Founder",
    joined: "Nov 24, 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Kabir Singh",
    email: "kabir@example.com",
    role: "Mentor",
    joined: "Nov 20, 2026",
    status: "Active",
  },
  {
    id: 4,
    name: "Ananya Roy",
    email: "ananya@example.com",
    role: "Student",
    joined: "Nov 18, 2026",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Ishaan Gupta",
    email: "ishaan@example.com",
    role: "Founder",
    joined: "Nov 15, 2026",
    status: "Active",
  },
  {
    id: 6,
    name: "Meera Sen",
    email: "meera@example.com",
    role: "Mentor",
    joined: "Nov 12, 2026",
    status: "Inactive",
  },
];

function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.role.toLowerCase().includes(search);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const countByRole = (role) =>
    users.filter((user) => user.role === role).length;

  const activeCount = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveCount = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  const toggleUserStatus = (userId) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setRoleFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="au-page">
      <div className="au-page-heading">
        <div>
          <span className="au-eyebrow">ADMINISTRATION / USERS</span>
          <h1>User Management</h1>
          <p>
            Manage registered students, founders and mentors across StartupHub.
          </p>
        </div>

        <div className="au-heading-total">
          <span>Total registered users</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <section className="au-stats-grid">
        <article className="au-stat-card">
          <div className="au-stat-icon au-purple">♙</div>
          <div className="au-stat-copy">
            <span>Total Users</span>
            <strong>{users.length}</strong>
            <small>All registered accounts</small>
          </div>
        </article>

        <article className="au-stat-card">
          <div className="au-stat-icon au-green">✓</div>
          <div className="au-stat-copy">
            <span>Active Users</span>
            <strong>{activeCount}</strong>
            <small>Currently active accounts</small>
          </div>
        </article>

        <article className="au-stat-card">
          <div className="au-stat-icon au-orange">◷</div>
          <div className="au-stat-copy">
            <span>Inactive Users</span>
            <strong>{inactiveCount}</strong>
            <small>Currently inactive accounts</small>
          </div>
        </article>

        <article className="au-stat-card">
          <div className="au-stat-icon au-blue">♧</div>
          <div className="au-stat-copy">
            <span>Students</span>
            <strong>{countByRole("Student")}</strong>
            <small>Registered student accounts</small>
          </div>
        </article>
      </section>

      <section className="au-role-overview">
        <div className="au-role-overview-heading">
          <div>
            <h2>Account Overview</h2>
            <p>Registered users by account type.</p>
          </div>
        </div>

        <div className="au-role-list">
          <div className="au-role-item">
            <span className="au-role-dot student-dot" />
            <span>Students</span>
            <strong>{countByRole("Student")}</strong>
          </div>

          <div className="au-role-item">
            <span className="au-role-dot founder-dot" />
            <span>Founders</span>
            <strong>{countByRole("Founder")}</strong>
          </div>

          <div className="au-role-item">
            <span className="au-role-dot mentor-dot" />
            <span>Mentors</span>
            <strong>{countByRole("Mentor")}</strong>
          </div>
        </div>
      </section>

      <section className="au-users-panel">
        <div className="au-panel-heading">
          <div>
            <h2>Registered Users</h2>
            <p>Search accounts, filter by role and manage account status.</p>
          </div>

          <span className="au-result-count">
            {filteredUsers.length} of {users.length} users
          </span>
        </div>

        <div className="au-controls">
          <label className="au-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search name, email or role..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter users by role"
          >
            <option value="All">All Roles</option>
            <option value="Student">Students</option>
            <option value="Founder">Founders</option>
            <option value="Mentor">Mentors</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter users by status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {(searchTerm || roleFilter !== "All" || statusFilter !== "All") && (
            <button
              type="button"
              className="au-clear-button"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="au-table-wrapper">
          <table className="au-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Date Joined</th>
                <th>Status</th>
                <th>Account Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="au-user-cell">
                      <div className="au-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="au-user-details">
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`au-role-badge ${user.role.toLowerCase()}`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="au-joined-date">{user.joined}</td>

                  <td>
                    <span
                      className={`au-status-badge ${user.status.toLowerCase()}`}
                    >
                      <i />
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className={`au-action-button ${
                        user.status === "Active" ? "deactivate" : "activate"
                      }`}
                      onClick={() => toggleUserStatus(user.id)}
                    >
                      {user.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5">
                    <div className="au-empty-state">
                      <span>⌕</span>
                      <strong>No users found</strong>
                      <p>Try changing your search or filter options.</p>
                      <button type="button" onClick={clearFilters}>
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="au-panel-footer">
          <span>
            Showing {filteredUsers.length} of {users.length} registered users
          </span>
          <span className="au-demo-note">
            Demo data · Changes reset when the page reloads
          </span>
        </div>
      </section>
    </div>
  );
}

export default AdminUsers;
