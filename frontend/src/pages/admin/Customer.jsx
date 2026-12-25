import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  User,
  ArrowLeft,
  Save,
  RotateCcw,
  Phone,
  ChevronLeft,
  ChevronRight,
  Users,
  LayoutGrid,
  List,
  ShoppingBag,
  CreditCard,
  CalendarDays,
  Receipt,
  Wallet
} from "lucide-react";

import "./Customer.css";

// ======================================================
// STATUS OPTIONS
// ======================================================
const STATUSES = ["Active", "Inactive", "VIP"];

// ======================================================
// DUMMY CUSTOMERS DATA (name + phone only)
// ======================================================
const initialCustomers = [
  {
    id: 1,
    name: "Ali Hassan",
    phone: "+92 300 1234567",
    totalPurchases: 12,
    totalSpent: 145000,
    todayPurchase: 3,
    todayBill: 18500,
    lastPurchase: "Whey Protein",
    status: "VIP",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 2,
    name: "Ahmed Raza",
    phone: "+92 301 2345678",
    totalPurchases: 5,
    totalSpent: 42000,
    todayPurchase: 1,
    todayBill: 6500,
    lastPurchase: "BCAA",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Fatima Noor",
    phone: "+92 302 3456789",
    totalPurchases: 18,
    totalSpent: 210000,
    todayPurchase: 2,
    todayBill: 22000,
    lastPurchase: "Mass Gainer",
    status: "VIP",
    image: "https://i.pravatar.cc/150?img=45"
  },
  {
    id: 4,
    name: "Usman Tariq",
    phone: "+92 303 4567890",
    totalPurchases: 2,
    totalSpent: 8500,
    todayPurchase: 0,
    todayBill: 0,
    lastPurchase: "Shaker Bottle",
    status: "Inactive",
    image: "https://i.pravatar.cc/150?img=13"
  },
  {
    id: 5,
    name: "Ayesha Khan",
    phone: "+92 304 5678901",
    totalPurchases: 8,
    totalSpent: 76000,
    todayPurchase: 2,
    todayBill: 9800,
    lastPurchase: "Gym Gloves",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 6,
    name: "Bilal Ahmed",
    phone: "+92 305 6789012",
    totalPurchases: 15,
    totalSpent: 168000,
    todayPurchase: 4,
    todayBill: 32000,
    lastPurchase: "Creatine",
    status: "VIP",
    image: "https://i.pravatar.cc/150?img=14"
  },
  {
    id: 7,
    name: "Zainab Malik",
    phone: "+92 306 7890123",
    totalPurchases: 4,
    totalSpent: 32000,
    todayPurchase: 1,
    todayBill: 5500,
    lastPurchase: "Gym Belt",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=48"
  },
  {
    id: 8,
    name: "Hassan Sheikh",
    phone: "+92 307 8901234",
    totalPurchases: 7,
    totalSpent: 54000,
    todayPurchase: 0,
    todayBill: 0,
    lastPurchase: "Skipping Rope",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=15"
  },
  {
    id: 9,
    name: "Maryam Iqbal",
    phone: "+92 308 9012345",
    totalPurchases: 1,
    totalSpent: 3500,
    todayPurchase: 1,
    todayBill: 3500,
    lastPurchase: "Gym T-Shirt",
    status: "Inactive",
    image: "https://i.pravatar.cc/150?img=44"
  },
  {
    id: 10,
    name: "Hamza Siddiqui",
    phone: "+92 309 0123456",
    totalPurchases: 10,
    totalSpent: 98000,
    todayPurchase: 2,
    todayBill: 14500,
    lastPurchase: "Pre-Workout",
    status: "VIP",
    image: "https://i.pravatar.cc/150?img=16"
  },
  {
    id: 11,
    name: "Sara Ahmed",
    phone: "+92 310 1234567",
    totalPurchases: 6,
    totalSpent: 48000,
    todayPurchase: 1,
    todayBill: 4800,
    lastPurchase: "Protein Shake",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=49"
  },
  {
    id: 12,
    name: "Junaid Akhtar",
    phone: "+92 311 2345678",
    totalPurchases: 0,
    totalSpent: 0,
    todayPurchase: 0,
    todayBill: 0,
    lastPurchase: "-",
    status: "Inactive",
    image: "https://i.pravatar.cc/150?img=17"
  }
];

const emptyForm = {
  name: "",
  phone: "",
  totalPurchases: "",
  totalSpent: "",
  todayPurchase: "",
  todayBill: "",
  lastPurchase: "",
  status: "Active",
  image: ""
};

const BackButton = ({ onClick }) => (
  <button type="button" className="customer-back-btn" onClick={onClick}>
    <ArrowLeft size={19} />
    Back to Customers
  </button>
);

const Customer = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewMode, setViewMode] = useState("grid");

  const [screen, setScreen] = useState("list");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = viewMode === "grid" ? 9 : 10;

  const getStatusClass = (status) => {
    if (status === "VIP") return "vip";
    if (status === "Active") return "active";
    return "inactive";
  };

  // ======================================================
  // SUMMARY STATS
  // ======================================================
  const summary = useMemo(() => {
    const totalCustomers = customers.length;

    const todayCustomers = customers.filter(
      (c) => Number(c.todayPurchase) > 0
    ).length;

    const todayBills = customers.reduce(
      (sum, c) => sum + (Number(c.todayPurchase) || 0),
      0
    );

    const todayRevenue = customers.reduce(
      (sum, c) => sum + (Number(c.todayBill) || 0),
      0
    );

    return {
      totalCustomers,
      todayCustomers,
      todayBills,
      todayRevenue
    };
  }, [customers]);

  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      if (selectedCustomer?.id === id) {
        setSelectedCustomer(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedCustomer(null);
    setFormData({
      ...emptyForm,
      image: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 60) + 1}`
    });
    setScreen("add");
  };

  const handleEditClick = (customer) => {
    setSelectedCustomer(customer);
    setFormData({ ...customer });
    setScreen("edit");
  };

  const handleViewClick = (customer) => {
    setSelectedCustomer(customer);
    setScreen("view");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();

    const purchasesNum = Math.max(0, Number(formData.totalPurchases) || 0);
    const spentNum = Math.max(0, Number(formData.totalSpent) || 0);
    const todayP = Math.max(0, Number(formData.todayPurchase) || 0);
    const todayB = Math.max(0, Number(formData.todayBill) || 0);

    const cleaned = {
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      totalPurchases: purchasesNum,
      totalSpent: spentNum,
      todayPurchase: todayP,
      todayBill: todayB,
      lastPurchase: formData.lastPurchase.trim() || "-"
    };

    if (screen === "add") {
      const nextId =
        customers.length > 0
          ? Math.max(...customers.map((c) => c.id)) + 1
          : 1;
      setCustomers((prev) => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
    } else {
      setCustomers((prev) =>
        prev.map((c) => (c.id === cleaned.id ? cleaned : c))
      );
      setSelectedCustomer(cleaned);
    }
    setScreen("list");
  };

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesStatus =
        statusFilter === "All" || c.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
      );
    });
  }, [customers, searchQuery, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" || statusFilter !== "All";

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="customer-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="customer-page-header customer-page-header-single">
          <div>
            <h1>{screen === "add" ? "Add New Customer" : "Edit Customer"}</h1>
            <p>
              {screen === "add"
                ? "Add a new customer to KINETIX."
                : "Update the selected customer's information."}
            </p>
          </div>
        </div>

        <div className="customer-form-card">
          <form onSubmit={handleSaveForm} className="customer-form">
            <div className="customer-form-section">
              <User size={19} />
              Personal Information
            </div>

            <div className="customer-form-row">
              <div className="customer-form-group">
                <label>Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Ali Hassan"
                />
              </div>

              <div className="customer-form-group">
                <label>Phone Number</label>
                <input
                  required
                  type="text"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+92 300 1234567"
                />
              </div>
            </div>

            <div className="customer-form-row">
              <div className="customer-form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="customer-form-group">
                <label>Photo URL</label>
                <input
                  required
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="Enter image URL"
                />
              </div>
            </div>

            <div className="customer-form-section">
              <CalendarDays size={19} />
              Today's Activity
            </div>

            <div className="customer-form-row">
              <div className="customer-form-group">
                <label>Today's Purchases</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.todayPurchase}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      todayPurchase: e.target.value
                    })
                  }
                  placeholder="0"
                />
              </div>

              <div className="customer-form-group">
                <label>Today's Bill (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.todayBill}
                  onChange={(e) =>
                    setFormData({ ...formData, todayBill: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="customer-form-row">
              <div className="customer-form-group">
                <label>Last Purchase Item</label>
                <input
                  type="text"
                  value={formData.lastPurchase}
                  onChange={(e) =>
                    setFormData({ ...formData, lastPurchase: e.target.value })
                  }
                  placeholder="e.g. Whey Protein"
                />
              </div>
            </div>

            <div className="customer-form-section">
              <CreditCard size={19} />
              Overall Summary
            </div>

            <div className="customer-form-row">
              <div className="customer-form-group">
                <label>Total Purchases</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalPurchases}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      totalPurchases: e.target.value
                    })
                  }
                  placeholder="0"
                />
              </div>

              <div className="customer-form-group">
                <label>Total Spent (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalSpent}
                  onChange={(e) =>
                    setFormData({ ...formData, totalSpent: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="customer-form-actions">
              <button
                type="button"
                className="customer-btn-cancel"
                onClick={() => setScreen("list")}
              >
                Cancel
              </button>
              <button type="submit" className="customer-btn-primary">
                <Save size={18} />
                {screen === "add" ? "Save Customer" : "Update Customer"}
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
  if (screen === "view" && selectedCustomer) {
    return (
      <motion.div
        className="customer-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="customer-page-header customer-page-header-single">
          <div>
            <h1>Customer Details</h1>
            <p>Complete customer and purchase information.</p>
          </div>
        </div>

        <div className="customer-view-card">
          <div className="customer-view-info">
            <div className="customer-view-banner">
              <img
                src={selectedCustomer.image}
                alt={selectedCustomer.name}
                className="customer-view-avatar"
              />

              <div className="customer-view-identity">
                <h2>{selectedCustomer.name}</h2>
                <p>{selectedCustomer.phone}</p>

                <span
                  className={`customer-status-inline ${getStatusClass(
                    selectedCustomer.status
                  )}`}
                >
                  {selectedCustomer.status}
                </span>
              </div>

              <button
                type="button"
                className="customer-btn-primary"
                onClick={() => handleEditClick(selectedCustomer)}
              >
                <Pencil size={18} />
                Edit Customer
              </button>
            </div>

            <div className="customer-view-grid">
              <div className="customer-view-item">
                <span>Phone</span>
                <strong>
                  <Phone size={16} /> {selectedCustomer.phone}
                </strong>
              </div>

              <div className="customer-view-item">
                <span>Today's Purchases</span>
                <strong>
                  <ShoppingBag size={16} />{" "}
                  {selectedCustomer.todayPurchase || 0}
                </strong>
              </div>

              <div className="customer-view-item">
                <span>Today's Bill</span>
                <strong className="text-green">
                  PKR{" "}
                  {Number(selectedCustomer.todayBill || 0).toLocaleString()}
                </strong>
              </div>

              <div className="customer-view-item">
                <span>Last Purchase</span>
                <strong>{selectedCustomer.lastPurchase || "-"}</strong>
              </div>

              <div className="customer-view-item">
                <span>Total Purchases</span>
                <strong>
                  <ShoppingBag size={16} /> {selectedCustomer.totalPurchases}
                </strong>
              </div>

              <div className="customer-view-item">
                <span>Total Spent</span>
                <strong className="text-green">
                  PKR{" "}
                  {Number(selectedCustomer.totalSpent).toLocaleString()}
                </strong>
              </div>

              <div className="customer-view-item">
                <span>Status</span>
                <strong
                  className={
                    selectedCustomer.status === "VIP"
                      ? "text-gold"
                      : selectedCustomer.status === "Active"
                      ? "text-green"
                      : "text-red"
                  }
                >
                  {selectedCustomer.status}
                </strong>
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
      className="customer-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* HEADER */}
      <div className="customer-page-header">
        <div>
          <h1>Customers</h1>
          <p>Manage all gym customers, phone numbers and purchase history.</p>
        </div>

        <div className="customer-header-actions">
          <div className="customer-view-toggle">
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
            className="customer-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} />
            Add New Customer
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="customer-summary">
        <div className="customer-summary-card">
          <div className="customer-summary-icon">
            <Users size={22} />
          </div>
          <div>
            <span>Total Customers</span>
            <strong>{summary.totalCustomers}</strong>
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-icon">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Today's Customers</span>
            <strong>{summary.todayCustomers}</strong>
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-icon">
            <Receipt size={22} />
          </div>
          <div>
            <span>Today's Bills</span>
            <strong>{summary.todayBills}</strong>
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-icon">
            <Wallet size={22} />
          </div>
          <div>
            <span>Today's Revenue</span>
            <strong>PKR {summary.todayRevenue.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="customer-toolbar">
        <div className="customer-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or phone number..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="customer-filters">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="VIP">VIP</option>
            <option value="Inactive">Inactive</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="customer-btn-reset"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* CUSTOMERS */}
      {currentItems.length === 0 ? (
        <div className="customer-empty">
          <Users size={48} />
          <h3>No customers found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* ===================== GRID VIEW ===================== */
        <div className="customer-grid">
          <AnimatePresence>
            {currentItems.map((customer, index) => (
              <motion.div
                key={customer.id}
                className="customer-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <div className="customer-card-header">
                  <img
                    src={customer.image}
                    alt={customer.name}
                    className="customer-card-avatar"
                  />
                  <span
                    className={`customer-status ${getStatusClass(
                      customer.status
                    )}`}
                  >
                    {customer.status}
                  </span>
                </div>

                <div className="customer-card-body">
                  <h3 className="customer-card-name">{customer.name}</h3>

                  <div className="customer-card-info">
                    <div className="customer-card-info-row">
                      <Phone size={14} />
                      <span>{customer.phone}</span>
                    </div>
                  </div>

                  <div className="customer-card-today">
                    <div className="customer-card-today-row">
                      <span>Today</span>
                      <strong>{customer.todayPurchase || 0}</strong>
                    </div>
                    <div className="customer-card-today-row">
                      <span>Bill</span>
                      <strong className="text-green">
                        PKR {Number(customer.todayBill || 0).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="customer-card-stats">
                    <div className="customer-card-stat">
                      <span>Total</span>
                      <strong>{customer.totalPurchases}</strong>
                    </div>
                    <div className="customer-card-stat">
                      <span>Spent</span>
                      <strong className="text-green">
                        PKR {Number(customer.totalSpent).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="customer-card-actions">
                    <button
                      type="button"
                      className="customer-action-btn view btn-3d-icon"
                      onClick={() => handleViewClick(customer)}
                      title="View"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="customer-action-btn edit btn-3d-icon"
                      onClick={() => handleEditClick(customer)}
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="customer-action-btn delete btn-3d-icon"
                      onClick={() => handleDelete(customer.id)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        /* ===================== ROWS VIEW ===================== */
        <div className="customer-rows-wrapper">
          <table className="customer-rows-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Today</th>
                <th>Today Bill</th>
                <th>Last Purchase</th>
                <th>Total</th>
                <th>Total Spent</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {currentItems.map((customer, index) => (
                  <motion.tr
                    key={customer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                  >
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td>
                      <img
                        src={customer.image}
                        alt={customer.name}
                        className="customer-row-image"
                      />
                    </td>
                    <td className="customer-row-name">{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.todayPurchase || 0}</td>
                    <td className="customer-row-price">
                      PKR {Number(customer.todayBill || 0).toLocaleString()}
                    </td>
                    <td>{customer.lastPurchase || "-"}</td>
                    <td>{customer.totalPurchases}</td>
                    <td className="customer-row-price">
                      PKR {Number(customer.totalSpent).toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`customer-status-inline ${getStatusClass(
                          customer.status
                        )}`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <div className="customer-rows-actions">
                        <button
                          type="button"
                          className="customer-action-btn view btn-3d-icon"
                          onClick={() => handleViewClick(customer)}
                          title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          className="customer-action-btn edit btn-3d-icon"
                          onClick={() => handleEditClick(customer)}
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          className="customer-action-btn delete btn-3d-icon"
                          onClick={() => handleDelete(customer.id)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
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
      {filteredCustomers.length > 0 && (
        <div className="customer-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>
              {Math.min(indexOfLastItem, filteredCustomers.length)}
            </strong>{" "}
            of <strong>{filteredCustomers.length}</strong> customers
          </span>

          <div className="customer-pagination-controls">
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
    </motion.div>
  );
};

export default Customer;