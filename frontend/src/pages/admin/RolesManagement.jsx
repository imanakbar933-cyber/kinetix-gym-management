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
  ShieldCheck,
  Users,
  Lock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronLeft,
  LayoutGrid,
  List,
  Star,
  Shield,
  Check
} from "lucide-react";

import "./RolesManagement.css";

// ======================================================
// MODULES + ACTIONS
// ======================================================
const MODULES = [
  "Dashboard",
  "Members",
  "Workout Plans",
  "Diet Plans",
  "Attendance",
  "POS",
  "Billing",
  "Reports",
  "User Management"
];

const ACTIONS = [
  { key: "view", label: "View" },
  { key: "add", label: "Add" },
  { key: "edit", label: "Edit" },
  { key: "delete", label: "Delete" }
];

// ======================================================
// PERMISSION HELPER
// ======================================================
const makePerms = (overrides = {}) => {
  const base = {};
  MODULES.forEach((m) => {
    base[m] = { view: false, add: false, edit: false, delete: false };
  });
  Object.entries(overrides).forEach(([mod, val]) => {
    if (base[mod]) base[mod] = { ...base[mod], ...val };
  });
  return base;
};

// ======================================================
// DUMMY ROLES
// systemRole: true = built-in role (can edit, can't delete)
// ======================================================
const initialRoles = [
  {
    id: 1,
    name: "Super Admin",
    description: "Full access to all modules and system settings.",
    status: "Active",
    systemRole: true,
    protected: true,
    users: 1,
    permissions: makePerms({
      Dashboard: { view: true },
      Members: { view: true, add: true, edit: true, delete: true },
      "Workout Plans": { view: true, add: true, edit: true, delete: true },
      "Diet Plans": { view: true, add: true, edit: true, delete: true },
      Attendance: { view: true, add: true, edit: true, delete: true },
      POS: { view: true, add: true, edit: true, delete: true },
      Billing: { view: true, add: true, edit: true, delete: true },
      Reports: { view: true, add: true, edit: true, delete: true },
      "User Management": { view: true, add: true, edit: true, delete: true }
    })
  },
  {
    id: 2,
    name: "Admin",
    description: "Manage members, trainers, daily operations and reports.",
    status: "Active",
    systemRole: true,
    protected: true,
    users: 2,
    permissions: makePerms({
      Dashboard: { view: true },
      Members: { view: true, add: true, edit: true, delete: true },
      "Workout Plans": { view: true, add: true, edit: true, delete: true },
      "Diet Plans": { view: true, add: true, edit: true, delete: true },
      Attendance: { view: true, add: true, edit: true },
      POS: { view: true, add: true, edit: true },
      Billing: { view: true, add: true, edit: true },
      Reports: { view: true },
      "User Management": { view: true }
    })
  },
  {
    id: 3,
    name: "Trainer",
    description: "Manage assigned members, workout and diet plans.",
    status: "Active",
    systemRole: true,
    protected: false,
    users: 5,
    permissions: makePerms({
      Dashboard: { view: true },
      Members: { view: true, edit: true },
      "Workout Plans": { view: true, add: true, edit: true },
      "Diet Plans": { view: true, add: true, edit: true },
      Attendance: { view: true, edit: true },
      Reports: { view: true }
    })
  },
  {
    id: 4,
    name: "Member",
    description: "View own profile, workout plans and personal records.",
    status: "Active",
    systemRole: true,
    protected: true,
    users: 30,
    permissions: makePerms({
      Dashboard: { view: true },
      "Workout Plans": { view: true },
      "Diet Plans": { view: true },
      Attendance: { view: true }
    })
  }
];

const emptyForm = () => ({
  name: "",
  description: "",
  status: "Active",
  permissions: makePerms()
});

// ======================================================
// COMPONENT
// ======================================================
const RolesManagement = () => {
  const [roles, setRoles] = useState(initialRoles);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const [screen, setScreen] = useState("list");
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState(emptyForm());

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState(null);

  // ======================================================
  // TOAST HELPER
  // ======================================================
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ======================================================
  // FILTERED + SUMMARY
  // ======================================================
  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return roles;
    return roles.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }, [roles, searchQuery]);

  const summary = useMemo(() => {
    const total = roles.length;
    const active = roles.filter((r) => r.status === "Active").length;
    const custom = roles.filter((r) => !r.systemRole).length;
    const system = roles.filter((r) => r.systemRole).length;
    return { total, active, custom, system };
  }, [roles]);

  const countModules = (perms) =>
    MODULES.filter(
      (m) =>
        perms[m]?.view ||
        perms[m]?.add ||
        perms[m]?.edit ||
        perms[m]?.delete
    ).length;

  // ======================================================
  // CRUD
  // ======================================================
  const handleAddClick = () => {
    setSelectedRole(null);
    setFormData(emptyForm());
    setScreen("add");
  };

  const handleEditClick = (role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      description: role.description,
      status: role.status,
      permissions: JSON.parse(JSON.stringify(role.permissions))
    });
    setScreen("edit");
  };

  const handleViewClick = (role) => {
    setSelectedRole(role);
    setScreen("view");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showToast("Role name is required.", "error");
      return;
    }

    const cleaned = {
      name: formData.name.trim(),
      description: formData.description.trim() || "No description",
      status: formData.status,
      permissions: formData.permissions
    };

    if (screen === "add") {
      const nextId =
        roles.length > 0 ? Math.max(...roles.map((r) => r.id)) + 1 : 1;
      setRoles((prev) => [
        ...prev,
        {
          ...cleaned,
          id: nextId,
          systemRole: false,
          protected: false,
          users: 0
        }
      ]);
      showToast(`Role "${cleaned.name}" created successfully.`, "success");
    } else {
      setRoles((prev) =>
        prev.map((r) =>
          r.id === selectedRole.id ? { ...r, ...cleaned } : r
        )
      );
      showToast(`Role "${cleaned.name}" updated successfully.`, "success");
    }

    setScreen("list");
  };

  const handleToggleStatus = (role) => {
    const newStatus = role.status === "Active" ? "Inactive" : "Active";
    setRoles((prev) =>
      prev.map((r) =>
        r.id === role.id ? { ...r, status: newStatus } : r
      )
    );
    showToast(`Role "${role.name}" set to ${newStatus}.`, "success");
  };

  const handleDeleteConfirm = (role) => {
    if (role.systemRole) {
      showToast(
        "System roles cannot be deleted. You can deactivate them instead.",
        "error"
      );
      return;
    }
    setConfirmDelete(role);
  };

  const handleDeleteExecute = () => {
    if (!confirmDelete) return;
    setRoles((prev) => prev.filter((r) => r.id !== confirmDelete.id));
    showToast(`Role "${confirmDelete.name}" deleted.`, "success");
    setConfirmDelete(null);
  };

  // ======================================================
  // PERMISSION TOGGLES
  // ======================================================
  const togglePermission = (module, action) => {
    setFormData((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [module]: {
          ...prev.permissions[module],
          [action]: !prev.permissions[module][action]
        }
      }
    }));
  };

  const toggleModuleAll = (module) => {
    setFormData((prev) => {
      const p = prev.permissions[module];
      const allOn = ACTIONS.every((a) => p[a.key]);
      const next = {};
      ACTIONS.forEach((a) => (next[a.key] = !allOn));
      return {
        ...prev,
        permissions: { ...prev.permissions, [module]: next }
      };
    });
  };

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="role-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          type="button"
          className="role-back-btn"
          onClick={() => setScreen("list")}
        >
          <ChevronLeft size={19} /> Back to Roles
        </button>

        <div className="role-page-header">
          <div>
            <h1>{screen === "add" ? "Add New Role" : "Edit Role"}</h1>
            <p>
              {screen === "add"
                ? "Create a new role and configure its permissions."
                : "Update role information and access permissions."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="role-form-card">
          <div className="role-form-section">
            <ShieldCheck size={19} />
            Role Information
          </div>

          <div className="role-form-row">
            <div className="role-form-group role-form-group-full">
              <label>Role Name *</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g. Assistant Trainer"
              />
            </div>
          </div>

          <div className="role-form-row">
            <div className="role-form-group role-form-group-full">
              <label>Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="e.g. Can manage assigned members and workout plans."
              />
            </div>
          </div>

          <div className="role-form-row">
            <div className="role-form-group">
              <label>Role Status</label>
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

          <div className="role-form-section">
            <Lock size={19} />
            Permissions Management
          </div>

          <div className="perm-grid-wrapper">
            <table className="perm-table">
              <thead>
                <tr>
                  <th>Module</th>
                  {ACTIONS.map((a) => (
                    <th key={a.key}>{a.label}</th>
                  ))}
                  <th>All</th>
                </tr>
              </thead>
              <tbody>
                {MODULES.map((mod) => {
                  const perms = formData.permissions[mod];
                  const allOn = ACTIONS.every((a) => perms[a.key]);
                  return (
                    <tr key={mod}>
                      <td className="perm-module-name">{mod}</td>
                      {ACTIONS.map((a) => (
                        <td key={a.key}>
                          <label className="perm-checkbox-label">
                            <input
                              type="checkbox"
                              className="perm-checkbox"
                              checked={!!perms[a.key]}
                              onChange={() => togglePermission(mod, a.key)}
                            />
                            <span className="perm-checkbox-custom">
                              {perms[a.key] && <Check size={12} />}
                            </span>
                          </label>
                        </td>
                      ))}
                      <td>
                        <label className="perm-checkbox-label">
                          <input
                            type="checkbox"
                            className="perm-checkbox"
                            checked={allOn}
                            onChange={() => toggleModuleAll(mod)}
                          />
                          <span className="perm-checkbox-custom">
                            {allOn && <Check size={12} />}
                          </span>
                        </label>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="role-form-actions">
            <button
              type="button"
              className="role-btn-cancel"
              onClick={() => setScreen("list")}
            >
              Cancel
            </button>
            <button type="submit" className="role-btn-primary">
              <Save size={18} />
              {screen === "add" ? "Save Role" : "Update Role"}
            </button>
          </div>
        </form>
      </motion.div>
    );
  }

  // ======================================================
  // VIEW SCREEN
  // ======================================================
  if (screen === "view" && selectedRole) {
    return (
      <motion.div
        className="role-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          type="button"
          className="role-back-btn"
          onClick={() => setScreen("list")}
        >
          <ChevronLeft size={19} /> Back to Roles
        </button>

        <div className="role-page-header">
          <div>
            <h1>Role Permissions</h1>
            <p>
              {selectedRole.name} — {selectedRole.description}
            </p>
          </div>
        </div>

        <div className="role-view-card">
          <div className="role-view-header">
            <div className="role-view-title">
              <div className="role-view-icon">
                {selectedRole.systemRole ? (
                  <Star size={24} fill="currentColor" />
                ) : (
                  <ShieldCheck size={24} />
                )}
              </div>
              <div>
                <h2>{selectedRole.name}</h2>
                <p>{selectedRole.description}</p>
              </div>
            </div>

            <span
              className={`role-status-badge ${
                selectedRole.status === "Active" ? "active" : "inactive"
              }`}
            >
              {selectedRole.status}
            </span>
          </div>

          <div className="role-view-meta">
            <div className="role-view-meta-item">
              <span>Users with this role</span>
              <strong>{selectedRole.users}</strong>
            </div>
            <div className="role-view-meta-item">
              <span>System role</span>
              <strong>{selectedRole.systemRole ? "Yes" : "No"}</strong>
            </div>
            <div className="role-view-meta-item">
              <span>Modules accessible</span>
              <strong>
                {countModules(selectedRole.permissions)} / {MODULES.length}
              </strong>
            </div>
          </div>

          <div className="role-view-permissions">
            <h3>
              <Lock size={16} /> Permissions Matrix
            </h3>
            <table className="perm-table perm-table-view">
              <thead>
                <tr>
                  <th>Module</th>
                  {ACTIONS.map((a) => (
                    <th key={a.key}>{a.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MODULES.map((mod) => {
                  const p = selectedRole.permissions[mod];
                  return (
                    <tr key={mod}>
                      <td className="perm-module-name">{mod}</td>
                      {ACTIONS.map((a) => (
                        <td key={a.key}>
                          {p[a.key] ? (
                            <span className="perm-yes">
                              <CheckCircle2 size={16} />
                            </span>
                          ) : (
                            <span className="perm-no">
                              <XCircle size={16} />
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="role-view-actions">
            <button
              type="button"
              className="role-btn-cancel"
              onClick={() => setScreen("list")}
            >
              Back
            </button>
            <button
              type="button"
              className="role-btn-primary"
              onClick={() => handleEditClick(selectedRole)}
            >
              <Pencil size={18} /> Edit Role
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
      className="role-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className={`role-toast ${toast.type}`}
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
      <div className="role-page-header">
        <div>
          <h1>Roles Management</h1>
          <p>Manage system roles and access permissions.</p>
        </div>

        <div className="role-header-actions">
          <div className="role-view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "grid" ? "active" : ""
              }`}
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid size={18} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "list" ? "active" : ""
              }`}
              onClick={() => setViewMode("list")}
            >
              <List size={18} />
              <span>List</span>
            </button>
          </div>

          <button
            type="button"
            className="role-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} /> Add New Role
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="role-summary">
        <div className="role-summary-card">
          <div className="role-summary-icon blue">
            <ShieldCheck size={22} />
          </div>
          <div className="role-summary-body">
            <span>Total Roles</span>
            <strong>{summary.total}</strong>
          </div>
        </div>
        <div className="role-summary-card">
          <div className="role-summary-icon green">
            <CheckCircle2 size={22} />
          </div>
          <div className="role-summary-body">
            <span>Active Roles</span>
            <strong>{summary.active}</strong>
          </div>
        </div>
        <div className="role-summary-card">
          <div className="role-summary-icon orange">
            <Shield size={22} />
          </div>
          <div className="role-summary-body">
            <span>Custom Roles</span>
            <strong>{summary.custom}</strong>
          </div>
        </div>
        <div className="role-summary-card">
          <div className="role-summary-icon purple">
            <Star size={22} />
          </div>
          <div className="role-summary-body">
            <span>System Roles</span>
            <strong>{summary.system}</strong>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="role-toolbar">
        <div className="role-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search roles by name or description..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
            }}
          />
        </div>
        {(searchInput || searchQuery) && (
          <button
            type="button"
            className="role-btn-reset"
            onClick={() => {
              setSearchInput("");
              setSearchQuery("");
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        )}
      </div>

      {/* GRID VIEW */}
      {viewMode === "grid" ? (
        filteredRoles.length === 0 ? (
          <div className="role-empty">
            <ShieldCheck size={40} />
            <h3>No roles found</h3>
            <p>Try adjusting your search.</p>
          </div>
        ) : (
          <div className="role-grid">
            <AnimatePresence>
              {filteredRoles.map((role, index) => (
                <motion.div
                  key={role.id}
                  className="role-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  <div className="role-card-header">
                    <div className="role-card-icon">
                      {role.systemRole ? (
                        <Star size={22} fill="currentColor" />
                      ) : (
                        <ShieldCheck size={22} />
                      )}
                    </div>
                    <div className="role-card-header-info">
                      <h3>{role.name}</h3>
                      {role.systemRole && (
                        <span className="role-system-tag">System Role</span>
                      )}
                    </div>
                    <span
                      className={`role-status-badge ${
                        role.status === "Active" ? "active" : "inactive"
                      }`}
                    >
                      {role.status}
                    </span>
                  </div>

                  <div className="role-card-body">
                    <p className="role-card-desc">{role.description}</p>

                    <div className="role-card-stats">
                      <div className="role-card-stat">
                        <Users size={14} />
                        <strong>{role.users}</strong>
                        <span>users</span>
                      </div>
                      <div className="role-card-stat">
                        <Lock size={14} />
                        <strong>{countModules(role.permissions)}</strong>
                        <span>modules</span>
                      </div>
                    </div>

                    <div className="role-card-perms">
                      <div className="role-card-perms-title">
                        <Lock size={12} /> Permission Preview
                      </div>
                      <div className="role-card-perms-grid">
                        {MODULES.slice(0, 5).map((mod) => {
                          const p = role.permissions[mod];
                          const anyOn = ACTIONS.some((a) => p[a.key]);
                          return (
                            <div key={mod} className="role-card-perm-item">
                              <span
                                className={`perm-mini-box ${
                                  anyOn ? "on" : "off"
                                }`}
                              >
                                {anyOn && <Check size={9} />}
                              </span>
                              <span className="perm-mini-label">{mod}</span>
                            </div>
                          );
                        })}
                        {MODULES.length > 5 && (
                          <div className="role-card-perm-more">
                            +{MODULES.length - 5} more modules
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="role-card-actions">
                      <button
                        type="button"
                        className="role-action-btn view btn-3d-icon"
                        onClick={() => handleViewClick(role)}
                        title="View Permissions"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        className="role-action-btn edit btn-3d-icon"
                        onClick={() => handleEditClick(role)}
                        title="Edit Role"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="role-action-btn toggle btn-3d-icon"
                        onClick={() => handleToggleStatus(role)}
                        title={
                          role.status === "Active" ? "Deactivate" : "Activate"
                        }
                      >
                        {role.status === "Active" ? (
                          <XCircle size={15} />
                        ) : (
                          <CheckCircle2 size={15} />
                        )}
                      </button>
                      <button
                        type="button"
                        className={`role-action-btn delete btn-3d-icon ${
                          role.systemRole ? "disabled-look" : ""
                        }`}
                        onClick={() => handleDeleteConfirm(role)}
                        title={
                          role.systemRole
                            ? "System roles can't be deleted"
                            : "Delete Role"
                        }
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
        /* LIST VIEW */
        <div className="role-table-wrapper">
          {filteredRoles.length === 0 ? (
            <div className="role-empty">
              <ShieldCheck size={40} />
              <h3>No roles found</h3>
              <p>Try adjusting your search.</p>
            </div>
          ) : (
            <table className="role-table">
              <thead>
                <tr>
                  <th>Role Name</th>
                  <th>Description</th>
                  <th>Users</th>
                  <th>Modules</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredRoles.map((role) => (
                    <motion.tr
                      key={role.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <td>
                        <div className="role-name-cell">
                          <div className="role-name-icon">
                            {role.systemRole ? (
                              <Star size={16} fill="currentColor" />
                            ) : (
                              <ShieldCheck size={16} />
                            )}
                          </div>
                          <div>
                            <strong>{role.name}</strong>
                            {role.systemRole && (
                              <span className="role-system-tag">
                                System Role
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="role-desc-cell">{role.description}</td>
                      <td>
                        <span className="role-users-count">
                          <Users size={14} /> {role.users}
                        </span>
                      </td>
                      <td>
                        <span className="role-modules-count">
                          <Lock size={14} /> {countModules(role.permissions)} /{" "}
                          {MODULES.length}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`role-status-badge ${
                            role.status === "Active" ? "active" : "inactive"
                          }`}
                        >
                          {role.status}
                        </span>
                      </td>
                      <td>
                        <div className="role-actions">
                          <button
                            type="button"
                            className="role-action-btn view"
                            onClick={() => handleViewClick(role)}
                            title="View Permissions"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            className="role-action-btn edit"
                            onClick={() => handleEditClick(role)}
                            title="Edit Role"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="role-action-btn toggle"
                            onClick={() => handleToggleStatus(role)}
                            title={
                              role.status === "Active"
                                ? "Deactivate"
                                : "Activate"
                            }
                          >
                            {role.status === "Active" ? (
                              <XCircle size={15} />
                            ) : (
                              <CheckCircle2 size={15} />
                            )}
                          </button>
                          <button
                            type="button"
                            className={`role-action-btn delete ${
                              role.systemRole ? "disabled-look" : ""
                            }`}
                            onClick={() => handleDeleteConfirm(role)}
                            title={
                              role.systemRole
                                ? "System roles can't be deleted"
                                : "Delete Role"
                            }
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

      {/* DELETE CONFIRM MODAL */}
      {confirmDelete && (
        <div
          className="role-modal-backdrop"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="role-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="role-modal-header">
              <h2>
                <AlertTriangle size={20} /> Delete Role
              </h2>
              <button
                type="button"
                className="role-modal-close"
                onClick={() => setConfirmDelete(null)}
              >
                ✕
              </button>
            </div>
            <div className="role-modal-body">
              <p>
                Are you sure you want to delete{" "}
                <strong>{confirmDelete.name}</strong> role? This action cannot
                be undone.
              </p>
              <div className="role-modal-actions">
                <button
                  type="button"
                  className="role-btn-cancel"
                  onClick={() => setConfirmDelete(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="role-btn-danger"
                  onClick={handleDeleteExecute}
                >
                  <Trash2 size={17} /> Delete Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default RolesManagement;