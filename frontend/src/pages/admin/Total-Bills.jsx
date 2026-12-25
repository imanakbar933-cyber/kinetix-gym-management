import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  ArrowLeft,
  Save,
  RotateCcw,
  CalendarDays,
  CreditCard,
  Wallet,
  User,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  DollarSign,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Banknote,
  Landmark
} from "lucide-react";

import "./Total-Bills.css";

// ======================================================
// BILL TYPES (10 — no invoices)
// ======================================================
const BILL_TYPES = [
  "Membership Bills",
  "Registration Bills",
  "Personal Training Bills",
  "Locker Rental Bills",
  "Product Sales Bills",
  "Service Bills",
  "Equipment Bills",
  "Utility Bills",
  "Vendor Bills",
  "Staff Salary Bills"
];

// ======================================================
// PAYMENT METHODS
// ======================================================
const PAYMENT_METHODS = [
  "Cash",
  "Card",
  "Bank Transfer",
  "Easypaisa",
  "JazzCash"
];

// ======================================================
// DUMMY BILLS DATA
// ======================================================
const initialBills = [
  {
    id: 1,
    billNo: "BILL-0001",
    billType: "Membership Bills",
    party: "Ali Hassan",
    description: "VIP Membership — 6 Months",
    date: "2026-12-22",
    totalAmount: 45000,
    paid: 45000,
    due: 0,
    method: "Bank Transfer",
    status: "Paid"
  },
  {
    id: 2,
    billNo: "BILL-0002",
    billType: "Registration Bills",
    party: "Ahmed Raza",
    description: "New Member Registration Fee",
    date: "2026-12-22",
    totalAmount: 5000,
    paid: 5000,
    due: 0,
    method: "Cash",
    status: "Paid"
  },
  {
    id: 3,
    billNo: "BILL-0003",
    billType: "Personal Training Bills",
    party: "Fatima Noor",
    description: "Personal Trainer — 12 Sessions",
    date: "2026-12-21",
    totalAmount: 36000,
    paid: 20000,
    due: 16000,
    method: "Card",
    status: "Partial"
  },
  {
    id: 4,
    billNo: "BILL-0004",
    billType: "Locker Rental Bills",
    party: "Usman Tariq",
    description: "Locker Rental — Monthly",
    date: "2026-12-21",
    totalAmount: 2000,
    paid: 0,
    due: 2000,
    method: "Cash",
    status: "Unpaid"
  },
  {
    id: 5,
    billNo: "BILL-0005",
    billType: "Product Sales Bills",
    party: "Ayesha Khan",
    description: "Whey Protein 2kg + Shaker Bottle",
    date: "2026-12-20",
    totalAmount: 19700,
    paid: 19700,
    due: 0,
    method: "Easypaisa",
    status: "Paid"
  },
  {
    id: 6,
    billNo: "BILL-0006",
    billType: "Service Bills",
    party: "Bilal Ahmed",
    description: "Diet Plan + Workout Routine Consultation",
    date: "2026-12-20",
    totalAmount: 8000,
    paid: 5000,
    due: 3000,
    method: "Cash",
    status: "Partial"
  },
  {
    id: 7,
    billNo: "BILL-0007",
    billType: "Equipment Bills",
    party: "IronMaster Gym Equipment",
    description: "Treadmill Pro X1",
    date: "2026-12-19",
    totalAmount: 185000,
    paid: 150000,
    due: 35000,
    method: "Bank Transfer",
    status: "Partial"
  },
  {
    id: 8,
    billNo: "BILL-0008",
    billType: "Utility Bills",
    party: "K-Electric",
    description: "Electricity — November 2026",
    date: "2026-12-18",
    totalAmount: 85000,
    paid: 85000,
    due: 0,
    method: "Bank Transfer",
    status: "Paid"
  },
  {
    id: 9,
    billNo: "BILL-0009",
    billType: "Utility Bills",
    party: "Sui Gas",
    description: "Gas Bill — November 2026",
    date: "2026-12-18",
    totalAmount: 12000,
    paid: 0,
    due: 12000,
    method: "Cash",
    status: "Unpaid"
  },
  {
    id: 10,
    billNo: "BILL-0010",
    billType: "Vendor Bills",
    party: "Optimum Nutrition Pakistan",
    description: "Whey Protein, Creatine, BCAA Stock",
    date: "2026-12-17",
    totalAmount: 125000,
    paid: 85000,
    due: 40000,
    method: "Bank Transfer",
    status: "Partial"
  },
  {
    id: 11,
    billNo: "BILL-0011",
    billType: "Vendor Bills",
    party: "Nike Sports Wear",
    description: "Gym T-Shirts + Shorts Order",
    date: "2026-12-16",
    totalAmount: 68000,
    paid: 68000,
    due: 0,
    method: "Bank Transfer",
    status: "Paid"
  },
  {
    id: 12,
    billNo: "BILL-0012",
    billType: "Staff Salary Bills",
    party: "Trainer Team — December",
    description: "Salary for 4 trainers",
    date: "2026-12-15",
    totalAmount: 180000,
    paid: 180000,
    due: 0,
    method: "Bank Transfer",
    status: "Paid"
  },
  {
    id: 13,
    billNo: "BILL-0013",
    billType: "Membership Bills",
    party: "Hamza Siddiqui",
    description: "Gold Membership — 3 Months",
    date: "2026-12-14",
    totalAmount: 22000,
    paid: 22000,
    due: 0,
    method: "Card",
    status: "Paid"
  },
  {
    id: 14,
    billNo: "BILL-0014",
    billType: "Staff Salary Bills",
    party: "Receptionist — December",
    description: "Salary for 2 receptionists",
    date: "2026-12-14",
    totalAmount: 70000,
    paid: 35000,
    due: 35000,
    method: "Bank Transfer",
    status: "Partial"
  },
  {
    id: 15,
    billNo: "BILL-0015",
    billType: "Product Sales Bills",
    party: "Sara Ahmed",
    description: "Protein Shake + Energy Drink",
    date: "2026-12-13",
    totalAmount: 1650,
    paid: 1650,
    due: 0,
    method: "JazzCash",
    status: "Paid"
  }
];

const emptyForm = {
  billNo: "",
  billType: "Membership Bills",
  party: "",
  description: "",
  date: "",
  totalAmount: "",
  paid: "",
  due: "",
  method: "Cash",
  status: "Paid"
};

const BackButton = ({ onClick }) => (
  <button type="button" className="bill-back-btn" onClick={onClick}>
    <ArrowLeft size={19} />
    Back to Bills
  </button>
);

const TotalBills = () => {
  const [bills, setBills] = useState(initialBills);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewMode, setViewMode] = useState("grid");

  const [screen, setScreen] = useState("list");
  const [selectedBill, setSelectedBill] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = viewMode === "grid" ? 9 : 10;

  const autoStatus = (paid, due) => {
    const p = Number(paid) || 0;
    const d = Number(due) || 0;
    if (p > 0 && d > 0) return "Partial";
    if (d === 0 && p > 0) return "Paid";
    return "Unpaid";
  };

  const getStatusClass = (status) => {
    if (status === "Paid") return "paid";
    if (status === "Partial") return "partial";
    return "unpaid";
  };

  const summary = useMemo(() => {
    const totalBills = bills.length;
    const totalAmount = bills.reduce(
      (sum, b) => sum + (Number(b.totalAmount) || 0),
      0
    );
    const totalPaid = bills.reduce(
      (sum, b) => sum + (Number(b.paid) || 0),
      0
    );
    const totalDue = bills.reduce(
      (sum, b) => sum + (Number(b.due) || 0),
      0
    );

    return { totalBills, totalAmount, totalPaid, totalDue };
  }, [bills]);

  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setTypeFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this bill?")) {
      setBills((prev) => prev.filter((b) => b.id !== id));
      if (selectedBill?.id === id) {
        setSelectedBill(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedBill(null);
    const nextNum =
      bills.length > 0
        ? Math.max(...bills.map((b) => b.id)) + 1
        : 1;
    setFormData({
      ...emptyForm,
      billNo: `BILL-${String(nextNum).padStart(4, "0")}`,
      date: new Date().toISOString().split("T")[0]
    });
    setScreen("add");
  };

  const handleEditClick = (bill) => {
    setSelectedBill(bill);
    setFormData({ ...bill });
    setScreen("edit");
  };

  const handleViewClick = (bill) => {
    setSelectedBill(bill);
    setScreen("view");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();

    const totalNum = Math.max(0, Number(formData.totalAmount) || 0);
    const paidNum = Math.max(0, Number(formData.paid) || 0);
    const dueNum = Math.max(0, Number(formData.due) || 0);

    const cleaned = {
      ...formData,
      billNo: formData.billNo.trim(),
      party: formData.party.trim(),
      description: formData.description.trim(),
      totalAmount: totalNum,
      paid: paidNum,
      due: dueNum,
      status: autoStatus(paidNum, dueNum)
    };

    if (screen === "add") {
      const nextId =
        bills.length > 0
          ? Math.max(...bills.map((b) => b.id)) + 1
          : 1;
      setBills((prev) => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
    } else {
      setBills((prev) =>
        prev.map((b) => (b.id === cleaned.id ? cleaned : b))
      );
      setSelectedBill(cleaned);
    }
    setScreen("list");
  };

  const filteredBills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bills.filter((b) => {
      const matchesType =
        typeFilter === "All" || b.billType === typeFilter;
      const matchesStatus =
        statusFilter === "All" || b.status === statusFilter;
      if (!matchesType || !matchesStatus) return false;
      if (!q) return true;
      return (
        b.billNo.toLowerCase().includes(q) ||
        b.party.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.billType.toLowerCase().includes(q)
      );
    });
  }, [bills, searchQuery, typeFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBills.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredBills.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    typeFilter !== "All" ||
    statusFilter !== "All";

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="bill-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="bill-page-header bill-page-header-single">
          <div>
            <h1>{screen === "add" ? "Add New Bill" : "Edit Bill"}</h1>
            <p>
              {screen === "add"
                ? "Create a new bill in KINETIX."
                : "Update the selected bill's information."}
            </p>
          </div>
        </div>

        <div className="bill-form-card">
          <form onSubmit={handleSaveForm} className="bill-form">
            <div className="bill-form-section">
              <FileText size={19} />
              Bill Information
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group">
                <label>Bill No</label>
                <input
                  required
                  type="text"
                  value={formData.billNo}
                  onChange={(e) =>
                    setFormData({ ...formData, billNo: e.target.value })
                  }
                  placeholder="e.g. BILL-0001"
                />
              </div>

              <div className="bill-form-group">
                <label>Bill Type</label>
                <select
                  value={formData.billType}
                  onChange={(e) =>
                    setFormData({ ...formData, billType: e.target.value })
                  }
                >
                  {BILL_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group">
                <label>Party / Customer / Vendor</label>
                <input
                  required
                  type="text"
                  value={formData.party}
                  onChange={(e) =>
                    setFormData({ ...formData, party: e.target.value })
                  }
                  placeholder="e.g. Ali Hassan / K-Electric"
                />
              </div>

              <div className="bill-form-group">
                <label>Date</label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group bill-form-group-full">
                <label>Description</label>
                <input
                  required
                  type="text"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value
                    })
                  }
                  placeholder="e.g. VIP Membership — 6 Months"
                />
              </div>
            </div>

            <div className="bill-form-section">
              <DollarSign size={19} />
              Payment Details
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group">
                <label>Total Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalAmount}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      totalAmount: e.target.value
                    })
                  }
                  placeholder="0"
                />
              </div>

              <div className="bill-form-group">
                <label>Paid Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.paid}
                  onChange={(e) =>
                    setFormData({ ...formData, paid: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group">
                <label>Due Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.due}
                  onChange={(e) =>
                    setFormData({ ...formData, due: e.target.value })
                  }
                  placeholder="0"
                />
              </div>

              <div className="bill-form-group">
                <label>Payment Method</label>
                <select
                  value={formData.method}
                  onChange={(e) =>
                    setFormData({ ...formData, method: e.target.value })
                  }
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bill-form-row">
              <div className="bill-form-group">
                <label>Status (auto)</label>
                <input
                  type="text"
                  value={autoStatus(formData.paid, formData.due)}
                  readOnly
                />
              </div>
            </div>

            <div className="bill-form-actions">
              <button
                type="button"
                className="bill-btn-cancel"
                onClick={() => setScreen("list")}
              >
                Cancel
              </button>
              <button type="submit" className="bill-btn-primary">
                <Save size={18} />
                {screen === "add" ? "Save Bill" : "Update Bill"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  }

  // ======================================================
  // VIEW SCREEN
  // ======================================================
  if (screen === "view" && selectedBill) {
    return (
      <motion.div
        className="bill-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="bill-page-header bill-page-header-single">
          <div>
            <h1>Bill Details</h1>
            <p>Complete bill and payment information.</p>
          </div>
        </div>

        <div className="bill-view-card">
          <div className="bill-view-banner">
            <div className="bill-view-banner-icon">
              <Banknote size={40} />
            </div>

            <div className="bill-view-banner-info">
              <div className="bill-view-title-row">
                <div>
                  <h2>{selectedBill.billNo}</h2>
                  <p>{selectedBill.billType}</p>
                </div>

                <span
                  className={`bill-status-inline ${getStatusClass(
                    selectedBill.status
                  )}`}
                >
                  {selectedBill.status === "Paid" && (
                    <CheckCircle2 size={12} />
                  )}
                  {selectedBill.status === "Partial" && <Clock size={12} />}
                  {selectedBill.status === "Unpaid" && (
                    <AlertCircle size={12} />
                  )}
                  {selectedBill.status}
                </span>
              </div>

              <div className="bill-view-actions">
                <button
                  type="button"
                  className="bill-btn-primary"
                  onClick={() => handleEditClick(selectedBill)}
                >
                  <Pencil size={18} />
                  Edit Bill
                </button>
              </div>
            </div>
          </div>

          <div className="bill-view-body">
            <div className="bill-view-section">
              <div className="bill-view-section-title">
                <FileText size={16} />
                Bill Information
              </div>

              <div className="bill-view-grid">
                <div className="bill-view-item">
                  <span>Bill No</span>
                  <strong>{selectedBill.billNo}</strong>
                </div>

                <div className="bill-view-item">
                  <span>Bill Type</span>
                  <strong>{selectedBill.billType}</strong>
                </div>

                <div className="bill-view-item">
                  <span>Party</span>
                  <strong>
                    <User size={15} /> {selectedBill.party}
                  </strong>
                </div>

                <div className="bill-view-item">
                  <span>Date</span>
                  <strong>
                    <CalendarDays size={15} /> {selectedBill.date}
                  </strong>
                </div>

                <div className="bill-view-item bill-view-item-full">
                  <span>Description</span>
                  <strong>{selectedBill.description}</strong>
                </div>
              </div>
            </div>

            <div className="bill-view-section">
              <div className="bill-view-section-title">
                <DollarSign size={16} />
                Payment Summary
              </div>

              <div className="bill-view-grid">
                <div className="bill-view-item">
                  <span>Total Amount</span>
                  <strong>
                    PKR{" "}
                    {Number(selectedBill.totalAmount).toLocaleString()}
                  </strong>
                </div>

                <div className="bill-view-item">
                  <span>Paid</span>
                  <strong className="text-green">
                    PKR {Number(selectedBill.paid).toLocaleString()}
                  </strong>
                </div>

                <div className="bill-view-item">
                  <span>Due</span>
                  <strong
                    className={
                      Number(selectedBill.due) > 0
                        ? "text-red"
                        : "text-green"
                    }
                  >
                    PKR {Number(selectedBill.due).toLocaleString()}
                  </strong>
                </div>

                <div className="bill-view-item">
                  <span>Payment Method</span>
                  <strong>
                    <CreditCard size={15} /> {selectedBill.method}
                  </strong>
                </div>
              </div>
            </div>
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
      className="bill-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* HEADER */}
      <div className="bill-page-header">
        <div>
          <h1>All Bills</h1>
          <p>
            Centralized view of all gym bills — memberships, products,
            salaries, utilities & more.
          </p>
        </div>

        <div className="bill-header-actions">
          <div className="bill-view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "grid" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("grid");
                setCurrentPage(1);
              }}
              title="Grid view"
            >
              <LayoutGrid size={18} />
              <span>Grid</span>
            </button>

            <button
              type="button"
              className={`view-toggle-btn ${
                viewMode === "rows" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("rows");
                setCurrentPage(1);
              }}
              title="Rows view"
            >
              <List size={18} />
              <span>Rows</span>
            </button>
          </div>

          <button
            type="button"
            className="bill-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} />
            Add New Bill
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="bill-summary">
        <div className="bill-summary-card">
          <div className="bill-summary-icon blue">
            <Banknote size={22} />
          </div>
          <div className="bill-summary-body">
            <span>Total Bills</span>
            <strong>{summary.totalBills}</strong>
          </div>
        </div>

        <div className="bill-summary-card">
          <div className="bill-summary-icon">
            <DollarSign size={22} />
          </div>
          <div className="bill-summary-body">
            <span>Total Amount</span>
            <strong>PKR {summary.totalAmount.toLocaleString()}</strong>
          </div>
        </div>

        <div className="bill-summary-card">
          <div className="bill-summary-icon green">
            <Wallet size={22} />
          </div>
          <div className="bill-summary-body">
            <span>Total Paid</span>
            <strong>PKR {summary.totalPaid.toLocaleString()}</strong>
          </div>
        </div>

        <div className="bill-summary-card">
          <div className="bill-summary-icon red">
            <AlertCircle size={22} />
          </div>
          <div className="bill-summary-body">
            <span>Total Due</span>
            <strong>PKR {summary.totalDue.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="bill-toolbar">
        <div className="bill-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by bill no, party, description or type..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="bill-filters">
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Bill Types</option>
            {BILL_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Partial">Partial</option>
            <option value="Unpaid">Unpaid</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="bill-btn-reset"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* BILLS */}
      {currentItems.length === 0 ? (
        <div className="bill-empty">
          <Banknote size={48} />
          <h3>No bills found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* ===================== GRID VIEW — NEW RECEIPT STYLE ===================== */
        <div className="bill-grid">
          <AnimatePresence>
            {currentItems.map((bill, index) => (
              <motion.div
                key={bill.id}
                className="bill-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                {/* TOP STRIP — color by status */}
                <div
                  className={`bill-card-strip ${getStatusClass(
                    bill.status
                  )}`}
                >
                  <span className="bill-card-strip-no">{bill.billNo}</span>
                  <span
                    className={`bill-card-strip-status ${getStatusClass(
                      bill.status
                    )}`}
                  >
                    {bill.status}
                  </span>
                </div>

                {/* BODY */}
                <div className="bill-card-body">
                  <div className="bill-card-type-row">
                    <span className="bill-card-type">{bill.billType}</span>
                    <span className="bill-card-date">
                      <CalendarDays size={12} /> {bill.date}
                    </span>
                  </div>

                  <h3 className="bill-card-party">
                    <User size={16} /> {bill.party}
                  </h3>

                  <p className="bill-card-desc">{bill.description}</p>

                  {/* AMOUNTS — receipt style */}
                  <div className="bill-card-receipt">
                    <div className="bill-card-receipt-row">
                      <span>Total</span>
                      <strong>
                        PKR{" "}
                        {Number(bill.totalAmount).toLocaleString()}
                      </strong>
                    </div>
                    <div className="bill-card-receipt-row">
                      <span>Paid</span>
                      <strong className="text-green">
                        PKR {Number(bill.paid).toLocaleString()}
                      </strong>
                    </div>
                    <div className="bill-card-receipt-divider" />
                    <div className="bill-card-receipt-row">
                      <span>Due</span>
                      <strong
                        className={
                          Number(bill.due) > 0
                            ? "text-red"
                            : "text-green"
                        }
                      >
                        PKR {Number(bill.due).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="bill-card-method">
                    <CreditCard size={13} /> {bill.method}
                  </div>

                  <div className="bill-card-actions">
                    <button
                      type="button"
                      className="bill-action-btn view btn-3d-icon"
                      onClick={() => handleViewClick(bill)}
                      title="View"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="bill-action-btn edit btn-3d-icon"
                      onClick={() => handleEditClick(bill)}
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="bill-action-btn delete btn-3d-icon"
                      onClick={() => handleDelete(bill.id)}
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        /* ===================== ROWS VIEW ===================== */
        <div className="bill-rows-wrapper">
          <table className="bill-rows-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Bill No</th>
                <th>Bill Type</th>
                <th>Party</th>
                <th>Description</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Due</th>
                <th>Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {currentItems.map((bill, index) => (
                  <motion.tr
                    key={bill.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.02
                    }}
                  >
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td className="bill-row-no">{bill.billNo}</td>
                    <td>
                      <span className="bill-row-type">
                        {bill.billType}
                      </span>
                    </td>
                    <td className="bill-row-party">{bill.party}</td>
                    <td>
                      <span className="bill-row-desc">
                        {bill.description}
                      </span>
                    </td>
                    <td className="bill-row-date">{bill.date}</td>
                    <td className="bill-row-total">
                      PKR {Number(bill.totalAmount).toLocaleString()}
                    </td>
                    <td className="bill-row-paid">
                      PKR {Number(bill.paid).toLocaleString()}
                    </td>
                    <td
                      className={
                        Number(bill.due) > 0
                          ? "bill-row-due"
                          : "bill-row-paid"
                      }
                    >
                      PKR {Number(bill.due).toLocaleString()}
                    </td>
                    <td>{bill.method}</td>
                    <td>
                      <span
                        className={`bill-status-inline ${getStatusClass(
                          bill.status
                        )}`}
                      >
                        {bill.status}
                      </span>
                    </td>
                    <td>
                      <div className="bill-rows-actions">
                        <button
                          type="button"
                          className="bill-action-btn view btn-3d-icon"
                          onClick={() => handleViewClick(bill)}
                          title="View"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="bill-action-btn edit btn-3d-icon"
                          onClick={() => handleEditClick(bill)}
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="bill-action-btn delete btn-3d-icon"
                          onClick={() => handleDelete(bill.id)}
                          title="Delete"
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
        </div>
      )}

      {/* PAGINATION */}
      {filteredBills.length > 0 && (
        <div className="bill-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>
              {Math.min(indexOfLastItem, filteredBills.length)}
            </strong>{" "}
            of <strong>{filteredBills.length}</strong> bills
          </span>

          <div className="bill-pagination-controls">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={safePage === 1}
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (n) => (
                <button
                  key={n}
                  type="button"
                  className={safePage === n ? "active" : ""}
                  onClick={() => setCurrentPage(n)}
                >
                  {n}
                </button>
              )
            )}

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
    </motion.div>
  );
};

export default TotalBills;