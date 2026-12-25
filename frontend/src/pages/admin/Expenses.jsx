import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Expenses.css";

const CATEGORIES = [
  {
    name: "Utility Expenses",
    items: ["Electricity Bill", "Water Bill", "Internet Bill", "Gas Bill"],
  },
  {
    name: "Equipment Expenses",
    items: ["New Gym Equipment", "Equipment Repair", "Machine Maintenance", "Replacement Parts"],
  },
  {
    name: "Staff Expenses",
    items: ["Trainer Salaries", "Receptionist Salary", "Cleaning Staff Salary", "Staff Bonuses"],
  },
  {
    name: "Cleaning & Maintenance",
    items: ["Cleaning Products", "Sanitizers", "Floor Cleaning", "Washroom Supplies"],
  },
  {
    name: "Office Expenses",
    items: ["Stationery", "Printing", "Computer Accessories", "Software Subscription"],
  },
  {
    name: "Marketing Expenses",
    items: ["Facebook / Instagram Ads", "Promotional Banners", "Flyers", "Marketing Campaigns"],
  },
  {
    name: "Other Expenses",
    items: ["Building Rent", "Security Expenses", "Insurance", "Miscellaneous Expenses"],
  },
];

const initialExpenses = [
  {
    id: 1,
    category: "Utility Expenses",
    subCategory: "Electricity Bill",
    title: "September Electricity Bill",
    amount: 8500,
    date: "2026-09-05",
    paymentMethod: "Bank",
    paidTo: "K-Electric",
    description: "Monthly electricity bill for gym (equipment heavy load)",
    receipt: null,
  },
  {
    id: 2,
    category: "Staff Expenses",
    subCategory: "Trainer Salaries",
    title: "Trainer Salary - October",
    amount: 45000,
    date: "2026-10-01",
    paymentMethod: "Cash",
    paidTo: "Ali Trainer",
    description: "Monthly salary",
    receipt: null,
  },
];

const Expenses = () => {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("kinetix_expenses");
      return saved ? JSON.parse(saved) : initialExpenses;
    } catch {
      return initialExpenses;
    }
  });

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterDate, setFilterDate] = useState("");

  // ✅ Grid / Rows View state (localStorage se load)
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem("kinetix_expenses_view") || "grid";
  });

  useEffect(() => {
    localStorage.setItem("kinetix_expenses_view", viewMode);
  }, [viewMode]);

  // Stats
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const monthExpenses = expenses
    .filter((e) => new Date(e.date).getMonth() === new Date().getMonth())
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const todayExpenses = expenses
    .filter((e) => e.date === new Date().toISOString().split("T")[0])
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const totalRecords = expenses.length;

  // Filtered list
  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.paidTo.toLowerCase().includes(search.toLowerCase()) ||
        (e.description || "").toLowerCase().includes(search.toLowerCase());
      const matchCategory = filterCategory === "All" || e.category === filterCategory;
      const matchDate = !filterDate || e.date === filterDate;
      return matchSearch && matchCategory && matchDate;
    });
  }, [expenses, search, filterCategory, filterDate]);

  const handleDelete = (id) => {
    if (window.confirm("Delete this expense?")) {
      const updated = expenses.filter((e) => e.id !== id);
      setExpenses(updated);
      localStorage.setItem("kinetix_expenses", JSON.stringify(updated));
    }
  };

  const formatPKR = (n) => "PKR " + Number(n).toLocaleString();

  return (
    <div className="expenses-page">
      {/* Header */}
      <div className="expenses-header">
        <div>
          <h1>Expenses</h1>
          <p>Manage gym business expenses — utilities, staff, equipment & more.</p>
        </div>

        <div className="expenses-header-actions">
          {/* ✅ Grid / Rows Toggle */}
          <div className="view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
              Grid
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "rows" ? "active" : ""}`}
              onClick={() => setViewMode("rows")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              Rows
            </button>
          </div>

          <select
            className="expenses-filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>

          <button
            className="expenses-add-btn"
            onClick={() => navigate("/billing/expenses/add")}
          >
            <span>+</span> Add Expense
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="expenses-stats">
        <div className="expense-stat-card">
          <div className="stat-icon green">💰</div>
          <div>
            <span className="stat-label">TOTAL EXPENSES</span>
            <h3>{formatPKR(totalExpenses)}</h3>
          </div>
        </div>
        <div className="expense-stat-card">
          <div className="stat-icon blue">📅</div>
          <div>
            <span className="stat-label">THIS MONTH</span>
            <h3>{formatPKR(monthExpenses)}</h3>
          </div>
        </div>
        <div className="expense-stat-card">
          <div className="stat-icon yellow">📆</div>
          <div>
            <span className="stat-label">TODAY</span>
            <h3>{formatPKR(todayExpenses)}</h3>
          </div>
        </div>
        <div className="expense-stat-card">
          <div className="stat-icon red">📋</div>
          <div>
            <span className="stat-label">TOTAL RECORDS</span>
            <h3>{totalRecords}</h3>
          </div>
        </div>
      </div>

      {/* Search + Date filter */}
      <div className="expenses-search-row">
        <div className="expenses-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by title, vendor, description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <input
          type="date"
          className="expenses-date-filter"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />
      </div>

      {/* ===== GRID VIEW ===== */}
      {viewMode === "grid" && (
        <div className="expenses-grid">
          {filtered.length === 0 ? (
            <div className="empty-grid">No expenses found.</div>
          ) : (
            filtered.map((e) => (
              <div className="expense-card" key={e.id}>
                <div className="expense-card-top">
                  <span className="category-badge">{e.category}</span>
                  <span className="payment-badge">{e.paymentMethod}</span>
                </div>

                <h3 className="expense-card-title">{e.title}</h3>
                <div className="expense-card-sub">{e.subCategory}</div>

                <div className="expense-card-amount">{formatPKR(e.amount)}</div>

                <div className="expense-card-meta">
                  <div>
                    <span>DATE</span>
                    <strong>{e.date}</strong>
                  </div>
                  <div>
                    <span>PAID TO</span>
                    <strong>{e.paidTo}</strong>
                  </div>
                </div>

                {e.description && (
                  <p className="expense-card-desc">{e.description}</p>
                )}

                <div className="expense-card-actions">
                  {e.receipt ? (
                    <a href={e.receipt} target="_blank" rel="noreferrer" className="receipt-link">
                      View Receipt
                    </a>
                  ) : (
                    <span className="muted">No receipt</span>
                  )}

                  <div>
                    <button
                      className="icon-btn edit"
                      onClick={() => navigate(`/billing/expenses/edit/${e.id}`)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(e.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ===== ROWS VIEW ===== */}
      {viewMode === "rows" && (
        <div className="expenses-table-wrap">
          <table className="expenses-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Paid To</th>
                <th>Payment</th>
                <th>Amount</th>
                <th>Receipt</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-row">No expenses found.</td>
                </tr>
              ) : (
                filtered.map((e) => (
                  <tr key={e.id}>
                    <td>{e.date}</td>
                    <td>
                      <strong>{e.title}</strong>
                      <div className="sub-text">{e.subCategory}</div>
                    </td>
                    <td><span className="category-badge">{e.category}</span></td>
                    <td>{e.paidTo}</td>
                    <td><span className="payment-badge">{e.paymentMethod}</span></td>
                    <td className="amount-cell">{formatPKR(e.amount)}</td>
                    <td>
                      {e.receipt ? (
                        <a href={e.receipt} target="_blank" rel="noreferrer" className="receipt-link">View</a>
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                    <td className="actions-cell">
                      <button
                        className="icon-btn edit"
                        onClick={() => navigate(`/billing/expenses/edit/${e.id}`)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className="icon-btn delete"
                        onClick={() => handleDelete(e.id)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Expenses;