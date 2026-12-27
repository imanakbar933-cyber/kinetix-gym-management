import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Save,
  RotateCcw,
  Users,
  User,
  UserCheck,
  UserX,
  Shield,
  Mail,
  Phone,
  KeyRound,
  UserCog,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  RefreshCcw,
  LayoutGrid,
  List
} from "lucide-react";

import "./UsersManagement.css";

// ======================================================
// ROLE OPTIONS
// ======================================================
const ROLE_OPTIONS = ["Super Admin", "Admin", "Trainer", "Member"];

// ======================================================
// DUMMY USERS
// ======================================================
const initialUsers = [
  {
    id: 1,
    name: "Rahima Shuja",
    email: "rahima@kinetix.pk",
    phone: "+92 300 1234567",
    role: "Super Admin",
    status: "Active",
    username: "rahima.shuja",
    joinedOn: "2025-06-15",
    lastLogin: "2026-12-23"
  },
  {
    id: 2,
    name: "Ali Ahmed",
    email: "ali.ahmed@kinetix.pk",
    phone: "+92 301 2345678",
    role: "Trainer",
    status: "Active",
    username: "ali.ahmed",
    joinedOn: "2025-08-22",
    lastLogin: "2026-12-22"
  },
  {
    id: 3,
    name: "Sara Khan",
    email: "sara.khan@example.com",
    phone: "+92 302 3456789",
    role: "Member",
    status: "Active",
    username: "sara.khan",
    joinedOn: "2026-01-10",
    lastLogin: "2026-12-20"
  },
  {
    id: 4,
    name: "Usman Ali",
    email: "usman.ali@example.com",
    phone: "+92 303 4567890",
    role: "Member",
    status: "Inactive",
    username: "usman.ali",
    joinedOn: "2025-11-05",
    lastLogin: "2026-10-12"
  },
  {
    id: 5,
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    phone: "+92 304 5678901",
    role: "Member",
    status: "Active",
    username: "fatima.noor",
    joinedOn: "2026-02-18",
    lastLogin: "2026-12-19"
  },
  {
    id: 6,
    name: "Bilal Ahmed",
    email: "bilal.ahmed@kinetix.pk",
    phone: "+92 305 6789012",
    role: "Trainer",
    status: "Active",
    username: "bilal.ahmed",
    joinedOn: "2025-05-30",
    lastLogin: "2026-12-21"
  },
  {
    id: 7,
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
    phone: "+92 306 7890123",
    role: "Member",
    status: "Active",
    username: "ayesha.khan",
    joinedOn: "2026-03-25",
    lastLogin: "2026-12-18"
  },
  {
    id: 8,
    name: "Hassan Sheikh",
    email: "hassan.sheikh@example.com",
    phone: "+92 307 8901234",
    role: "Member",
    status: "Inactive",
    username: "hassan.sheikh",
    joinedOn: "2025-09-14",
    lastLogin: "2026-09-30"
  },
  {
    id: 9,
    name: "Zainab Malik",
    email: "zainab.malik@kinetix.pk",
    phone: "+92 308 9012345",
    role: "Admin",
    status: "Active",
    username: "zainab.malik",
    joinedOn: "2025-07-10",
    lastLogin: "2026-12-23"
  },
  {
    id: 10,
    name: "Hamza Siddiqui",
    email: "hamza.siddiqui@example.com",
    phone: "+92 309 0123456",
    role: "Member",
    status: "Active",
    username: "hamza.siddiqui",
    joinedOn: "2026-04-05",
    lastLogin: "2026-12-17"
  }
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  username: "",
  role: "Member",
  status: "Active",
  password: "",
  confirmPassword: "",
  allowLogin: true
};

const getStatusClass = (status) =>
  status === "Active" ? "active" : "inactive";

const getRoleClass = (role) => {
  if (role === "Super Admin") return "super";
  if (role === "Admin") return "admin";
  if (role === "Trainer") return "trainer";
  return "member";
};

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// ======================================================
// COMPONENT
// ======================================================
const UsersManagement = () => {
  const [users, setUsers] = useState(initialUsers);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewMode, setViewMode] = useState("grid"); // grid | list

  const [screen, setScreen] = useState("list"); // list | add | edit | view
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [resetTarget, setResetTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const itemsPerPage = viewMode === "grid" ? 9 : 8;

  // ======================================================
  // TOAST
  // ======================================================
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ======================================================
  // SUMMARY
  // ======================================================
  const summary = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === "Active").length;
    const trainers = users.filter((u) => u.role === "Trainer").length;
    const members = users.filter((u) => u.role === "Member").length;
    return { total, active, trainers, members };
  }, [users]);

  // ======================================================
  // FILTERED
  // ======================================================
  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      if (!matchesRole) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q)
      );
    });
  }, [users, searchQuery, roleFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

  const hasActiveFilters =
    searchQuery.trim() !== "" || roleFilter !== "All";

  // ======================================================
  // CRUD
  // ======================================================
  const handleAddClick = () => {
    setSelectedUser(null);
    setFormData({ ...emptyForm });
    setScreen("add");
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setFormData({ ...user, password: "", confirmPassword: "" });
    setScreen("edit");
  };

  const handleViewClick = (user) => {
    setSelectedUser(user);
    setScreen("view");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showToast("Full name is required.", "error");
      return;
    }

    if (!formData.email.trim()) {
      showToast("Email is required.", "error");
      return;
    }

    if (formData.allowLogin) {
      if (screen === "add") {
        if (!formData.password || formData.password.length < 6) {
          showToast("Password must be at least 6 characters.", "error");
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          showToast("Passwords do not match.", "error");
          return;
        }
      } else if (formData.password) {
        if (formData.password.length < 6) {
          showToast("Password must be at least 6 characters.", "error");
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          showToast("Passwords do not match.", "error");
          return;
        }
      }
    }

    const cleaned = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      username:
        formData.username.trim() ||
        formData.email
          .split("@")[0]
          .toLowerCase()
          .replace(/[^a-z0-9]/g, ""),
      role: formData.role,
      status: formData.status,
      joinedOn:
        screen === "add"
          ? new Date().toISOString().split("T")[0]
          : selectedUser.joinedOn,
      lastLogin: screen === "add" ? "-" : selectedUser.lastLogin
    };

    if (screen === "add") {
      const nextId =
        users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      setUsers((prev) => [...prev, { ...cleaned, id: nextId }]);
      showToast(`User "${cleaned.name}" created successfully.`, "success");
    } else {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id ? { ...u, ...cleaned } : u
        )
      );
      showToast(`User "${cleaned.name}" updated successfully.`, "success");
    }

    setScreen("list");
  };

  const handleToggleStatus = (user) => {
    const newStatus = user.status === "Active" ? "Inactive" : "Active";
    setUsers((prev) =>
      prev.map((u) =>
        u.id === user.id ? { ...u, status: newStatus } : u
      )
    );
    showToast(`"${user.name}" set to ${newStatus}.`, "success");
  };

  const handleChangeRole = (user, newRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, role: newRole } : u))
    );
    showToast(`"${user.name}" role changed to ${newRole}.`, "success");
  };

  const handleResetPassword = (user) => {
    setResetTarget(user);
  };

  const handleResetPasswordConfirm = () => {
    if (!resetTarget) return;
    showToast(`Password reset link sent to ${resetTarget.email}.`, "success");
    setResetTarget(null);
  };

  const handleDeleteConfirm = (user) => {
    setConfirmDelete(user);
  };

  const handleDeleteExecute = () => {
    if (!confirmDelete) return;
    setUsers((prev) => prev.filter((u) => u.id !== confirmDelete.id));
    showToast(`User "${confirmDelete.name}" deleted.`, "success");
    setConfirmDelete(null);
  };

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="user-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          type="button"
          className="user-back-btn"
          onClick={() => setScreen("list")}
        >
          <ChevronLeft size={19} /> Back to Users
        </button>

        <div className="user-page-header">
          <div>
            <h1>{screen === "add" ? "Add New User" : "Edit User"}</h1>
            <p>
              {screen === "add"
                ? "Create a new user account and assign a role."
                : "Update user information."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="user-form-card">
          <div className="user-form-section">
            <Users size={19} />
            User Information
          </div>

          <div className="user-form-row">
            <div className="user-form-group">
              <label>Full Name *</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g. Ali Ahmed"
              />
            </div>

            <div className="user-form-group">
              <label>Email Address *</label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="e.g. ali@example.com"
              />
            </div>
          </div>

          <div className="user-form-row">
            <div className="user-form-group">
              <label>Phone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+92 300 1234567"
              />
            </div>

            <div className="user-form-group">
              <label>Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                placeholder="Leave blank to auto-generate"
              />
            </div>
          </div>

          <div className="user-form-row">
            <div className="user-form-group">
              <label>Assign Role *</label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="user-form-group">
              <label>Account Status</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="user-form-section">
            <KeyRound size={19} />
            Login Credentials
          </div>

          <div className="user-form-checkbox-row">
            <label className="user-checkbox-label">
              <input
                type="checkbox"
                checked={formData.allowLogin}
                onChange={(e) =>
                  setFormData({ ...formData, allowLogin: e.target.checked })
                }
              />
              <span>Allow login</span>
            </label>
          </div>

          {formData.allowLogin && (
            <div className="user-form-row">
              <div className="user-form-group">
                <label>
                  Password {screen === "add" ? "*" : "(leave blank to keep)"}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Minimum 6 characters"
                />
              </div>

              <div className="user-form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value
                    })
                  }
                  placeholder="Re-enter password"
                />
              </div>
            </div>
          )}

          <div className="user-form-actions">
            <button
              type="button"
              className="user-btn-cancel"
              onClick={() => setScreen("list")}
            >
              Cancel
            </button>
            <button type="submit" className="user-btn-primary">
              <Save size={18} />
              {screen === "add" ? "Create User" : "Update User"}
            </button>
          </div>
        </form>
      </motion.div>
    );
  }

  // ======================================================
  // VIEW SCREEN
  // ======================================================
  if (screen === "view" && selectedUser) {
    return (
      <motion.div
        className="user-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          type="button"
          className="user-back-btn"
          onClick={() => setScreen("list")}
        >
          <ChevronLeft size={19} /> Back to Users
        </button>

        <div className="user-page-header">
          <div>
            <h1>User Profile</h1>
            <p>Complete user information and account settings.</p>
          </div>
        </div>

        <div className="user-view-card">
          <div className="user-view-header">
            <div className="user-view-avatar">
              {getInitials(selectedUser.name)}
            </div>
            <div className="user-view-title">
              <h2>{selectedUser.name}</h2>
              <p>
                @{selectedUser.username} · {selectedUser.role}
              </p>
            </div>
            <span
              className={`user-status-badge ${getStatusClass(
                selectedUser.status
              )}`}
            >
              {selectedUser.status}
            </span>
          </div>

          <div className="user-view-grid">
            <div className="user-view-item">
              <span>Email</span>
              <strong>
                <Mail size={15} /> {selectedUser.email}
              </strong>
            </div>
            <div className="user-view-item">
              <span>Phone</span>
              <strong>
                <Phone size={15} /> {selectedUser.phone}
              </strong>
            </div>
            <div className="user-view-item">
              <span>Role</span>
              <strong>
                <Shield size={15} /> {selectedUser.role}
              </strong>
            </div>
            <div className="user-view-item">
              <span>Joined On</span>
              <strong>{selectedUser.joinedOn}</strong>
            </div>
            <div className="user-view-item">
              <span>Last Login</span>
              <strong>{selectedUser.lastLogin}</strong>
            </div>
            <div className="user-view-item">
              <span>Username</span>
              <strong>@{selectedUser.username}</strong>
            </div>
          </div>

          <div className="user-view-actions">
            <button
              type="button"
              className="user-btn-cancel"
              onClick={() => setScreen("list")}
            >
              Back
            </button>
            <button
              type="button"
              className="user-btn-primary"
              onClick={() => handleEditClick(selectedUser)}
            >
              <Pencil size={18} /> Edit User
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // ======================================================
  // LIST SCREEN
  // ======================================================
  return (
    <motion.div
      className="user-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className={`user-toast ${toast.type}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {toast.type === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertTriangle size={18} />
            )}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <div className="user-page-header">
        <div>
          <h1>Users Management</h1>
          <p>Manage all registered system accounts.</p>
        </div>

        <div className="user-header-actions">
          <div className="user-view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "grid" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("grid");
                setCurrentPage(1);
              }}
            >
              <LayoutGrid size={18} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "list" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("list");
                setCurrentPage(1);
              }}
            >
              <List size={18} />
              <span>List</span>
            </button>
          </div>

          <button
            type="button"
            className="user-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} /> Add New User
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="user-summary">
        <div className="user-summary-card">
          <div className="user-summary-icon blue">
            <Users size={22} />
          </div>
          <div className="user-summary-body">
            <span>Total Users</span>
            <strong>{summary.total}</strong>
          </div>
        </div>
        <div className="user-summary-card">
          <div className="user-summary-icon green">
            <UserCheck size={22} />
          </div>
          <div className="user-summary-body">
            <span>Active Users</span>
            <strong>{summary.active}</strong>
          </div>
        </div>
        <div className="user-summary-card">
          <div className="user-summary-icon orange">
            <UserCog size={22} />
          </div>
          <div className="user-summary-body">
            <span>Trainers</span>
            <strong>{summary.trainers}</strong>
          </div>
        </div>
        <div className="user-summary-card">
          <div className="user-summary-icon purple">
            <User size={22} />
          </div>
          <div className="user-summary-body">
            <span>Members</span>
            <strong>{summary.members}</strong>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="user-toolbar">
        <div className="user-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, email, username or phone..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="user-filters">
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Roles</option>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="user-btn-reset"
              onClick={() => {
                setSearchInput("");
                setSearchQuery("");
                setRoleFilter("All");
                setCurrentPage(1);
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* ============ GRID VIEW ============ */}
      {viewMode === "grid" ? (
        currentItems.length === 0 ? (
          <div className="user-empty">
            <Users size={40} />
            <h3>No users found</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="user-grid">
            <AnimatePresence>
              {currentItems.map((user, index) => (
                <motion.div
                  key={user.id}
                  className="user-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  <div className="user-card-header">
                    <div
                      className={`user-card-avatar role-${getRoleClass(
                        user.role
                      )}`}
                    >
                      {getInitials(user.name)}
                    </div>
                    <span
                      className={`user-status-badge ${getStatusClass(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </div>

                  <div className="user-card-body">
                    <h3 className="user-card-name">{user.name}</h3>
                    <p className="user-card-username">@{user.username}</p>

                    <div className="user-card-role-row">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleChangeRole(user, e.target.value)
                        }
                        className={`user-role-select role-${getRoleClass(
                          user.role
                        )}`}
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="user-card-info">
                      <div className="user-card-info-row">
                        <Mail size={13} />
                        <span>{user.email}</span>
                      </div>
                      <div className="user-card-info-row">
                        <Phone size={13} />
                        <span>{user.phone}</span>
                      </div>
                    </div>

                    <div className="user-card-stats">
                      <div className="user-card-stat">
                        <span>Joined</span>
                        <strong>{user.joinedOn}</strong>
                      </div>
                      <div className="user-card-stat">
                        <span>Last Login</span>
                        <strong>{user.lastLogin}</strong>
                      </div>
                    </div>

                    <div className="user-card-actions">
                      <button
                        type="button"
                        className="user-action-btn view btn-3d-icon"
                        onClick={() => handleViewClick(user)}
                        title="View Profile"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        className="user-action-btn edit btn-3d-icon"
                        onClick={() => handleEditClick(user)}
                        title="Edit User"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="user-action-btn toggle btn-3d-icon"
                        onClick={() => handleToggleStatus(user)}
                        title={
                          user.status === "Active"
                            ? "Deactivate"
                            : "Activate"
                        }
                      >
                        {user.status === "Active" ? (
                          <UserX size={15} />
                        ) : (
                          <UserCheck size={15} />
                        )}
                      </button>
                      <button
                        type="button"
                        className="user-action-btn reset btn-3d-icon"
                        onClick={() => handleResetPassword(user)}
                        title="Reset Password"
                      >
                        <RefreshCcw size={15} />
                      </button>
                      <button
                        type="button"
                        className="user-action-btn delete btn-3d-icon"
                        onClick={() => handleDeleteConfirm(user)}
                        title="Delete User"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )
      ) : (
        /* ============ LIST VIEW ============ */
        <div className="user-table-wrapper">
          {currentItems.length === 0 ? (
            <div className="user-empty">
              <Users size={40} />
              <h3>No users found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          ) : (
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {currentItems.map((user) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <td>
                        <div className="user-name-cell">
                          <div
                            className={`user-avatar role-${getRoleClass(
                              user.role
                            )}`}
                          >
                            {getInitials(user.name)}
                          </div>
                          <div>
                            <strong>{user.name}</strong>
                            <span className="user-username">
                              @{user.username}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="user-table-email">{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        <select
                          value={user.role}
                          onChange={(e) =>
                            handleChangeRole(user, e.target.value)
                          }
                          className={`user-role-select role-${getRoleClass(
                            user.role
                          )}`}
                        >
                          {ROLE_OPTIONS.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span
                          className={`user-status-badge ${getStatusClass(
                            user.status
                          )}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="user-lastlogin">{user.lastLogin}</td>
                      <td>
                        <div className="user-actions">
                          <button
                            type="button"
                            className="user-action-btn view"
                            onClick={() => handleViewClick(user)}
                            title="View Profile"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            className="user-action-btn edit"
                            onClick={() => handleEditClick(user)}
                            title="Edit User"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="user-action-btn toggle"
                            onClick={() => handleToggleStatus(user)}
                            title={
                              user.status === "Active"
                                ? "Deactivate"
                                : "Activate"
                            }
                          >
                            {user.status === "Active" ? (
                              <UserX size={15} />
                            ) : (
                              <UserCheck size={15} />
                            )}
                          </button>
                          <button
                            type="button"
                            className="user-action-btn reset"
                            onClick={() => handleResetPassword(user)}
                            title="Reset Password"
                          >
                            <RefreshCcw size={15} />
                          </button>
                          <button
                            type="button"
                            className="user-action-btn delete"
                            onClick={() => handleDeleteConfirm(user)}
                            title="Delete User"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* PAGINATION */}
      {filteredUsers.length > 0 && (
        <div className="user-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>
              {Math.min(indexOfLastItem, filteredUsers.length)}
            </strong>{" "}
            of <strong>{filteredUsers.length}</strong> users
          </span>
          <div className="user-pagination-controls">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={safePage === 1}
            >
              <ChevronLeft size={17} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={safePage === n ? "active" : ""}
                onClick={() => setCurrentPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              disabled={safePage === totalPages}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      {confirmDelete && (
        <div
          className="user-modal-backdrop"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="user-modal-header">
              <h2>
                <AlertTriangle size={20} /> Delete User
              </h2>
              <button
                type="button"
                className="user-modal-close"
                onClick={() => setConfirmDelete(null)}
              >
                ✕
              </button>
            </div>
            <div className="user-modal-body">
              <p>
                Are you sure you want to delete{" "}
                <strong>{confirmDelete.name}</strong>? This will permanently
                remove their account.
              </p>
              <div className="user-modal-actions">
                <button
                  type="button"
                  className="user-btn-cancel"
                  onClick={() => setConfirmDelete(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="user-btn-danger"
                  onClick={handleDeleteExecute}
                >
                  <Trash2 size={17} /> Delete User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESET PASSWORD CONFIRM */}
      {resetTarget && (
        <div
          className="user-modal-backdrop"
          onClick={() => setResetTarget(null)}
        >
          <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="user-modal-header">
              <h2>
                <RefreshCcw size={20} /> Reset Password
              </h2>
              <button
                type="button"
                className="user-modal-close"
                onClick={() => setResetTarget(null)}
              >
                ✕
              </button>
            </div>
            <div className="user-modal-body">
              <p>
                Send password reset link to{" "}
                <strong>{resetTarget.email}</strong>? The user will need to set
                a new password.
              </p>
              <div className="user-modal-actions">
                <button
                  type="button"
                  className="user-btn-cancel"
                  onClick={() => setResetTarget(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="user-btn-primary"
                  onClick={handleResetPasswordConfirm}
                >
                  <RefreshCcw size={17} /> Send Reset Link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default UsersManagement;