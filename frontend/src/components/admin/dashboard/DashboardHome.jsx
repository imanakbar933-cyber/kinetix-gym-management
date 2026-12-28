import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
  FileText,
  Settings,
  Dumbbell,
  CreditCard,
  ChevronRight,
  X,
  Receipt,
  Mail,
  Phone,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer
} from "recharts";
import "./DashboardHome.css";

// ======================================================
// CHART DATA — by period
// ======================================================
const revenueByPeriod = {
  "Last 6 Months": [
    { name: "Jul", revenue: 420000 },
    { name: "Aug", revenue: 385000 },
    { name: "Sep", revenue: 510000 },
    { name: "Oct", revenue: 475000 },
    { name: "Nov", revenue: 620000 },
    { name: "Dec", revenue: 840000 }
  ],
  "Last Year": [
    { name: "Jan", revenue: 150000 },
    { name: "Feb", revenue: 220000 },
    { name: "Mar", revenue: 180000 },
    { name: "Apr", revenue: 280000 },
    { name: "May", revenue: 250000 },
    { name: "Jun", revenue: 350000 },
    { name: "Jul", revenue: 420000 },
    { name: "Aug", revenue: 385000 },
    { name: "Sep", revenue: 510000 },
    { name: "Oct", revenue: 475000 },
    { name: "Nov", revenue: 620000 },
    { name: "Dec", revenue: 840000 }
  ],
  "Last 30 Days": [
    { name: "W1", revenue: 180000 },
    { name: "W2", revenue: 215000 },
    { name: "W3", revenue: 245000 },
    { name: "W4", revenue: 320000 }
  ]
};

// ======================================================
// DUMMY MEMBERS
// ======================================================
const initialMembers = [
  {
    id: 1,
    name: "Ali Raza",
    plan: "Gold Membership",
    date: "Today",
    image: "https://i.pravatar.cc/150?img=11",
    phone: "+92 300 1234567",
    email: "ali.raza@example.com"
  },
  {
    id: 2,
    name: "Ayesha Khan",
    plan: "Platinum Membership",
    date: "Yesterday",
    image: "https://i.pravatar.cc/150?img=5",
    phone: "+92 301 2345678",
    email: "ayesha.khan@example.com"
  },
  {
    id: 3,
    name: "Muhammad Usman",
    plan: "Silver Membership",
    date: "Oct 24, 2026",
    image: "https://i.pravatar.cc/150?img=12",
    phone: "+92 302 3456789",
    email: "m.usman@example.com"
  },
  {
    id: 4,
    name: "Zainab Fatima",
    plan: "Gold Membership",
    date: "Oct 23, 2026",
    image: "https://i.pravatar.cc/150?img=9",
    phone: "+92 303 4567890",
    email: "zainab.f@example.com"
  }
];

// ======================================================
// DUMMY TRANSACTIONS
// ======================================================
const initialTransactions = [
  {
    id: "INV-2026-012",
    member: "Ali Raza",
    amount: "Rs 15,000.00",
    rawAmount: 15000,
    status: "Paid",
    date: "2026-12-23",
    method: "Cash",
    items: [{ desc: "Gold Membership — 1 Month", amount: 15000 }]
  },
  {
    id: "INV-2026-011",
    member: "Muhammad Usman",
    amount: "Rs 12,000.00",
    rawAmount: 12000,
    status: "Pending",
    date: "2026-12-22",
    method: "Bank Transfer",
    items: [{ desc: "Silver Membership — 1 Month", amount: 12000 }]
  },
  {
    id: "INV-2026-010",
    member: "Ayesha Khan",
    amount: "Rs 25,000.00",
    rawAmount: 25000,
    status: "Paid",
    date: "2026-12-21",
    method: "Card",
    items: [{ desc: "Platinum Membership — 1 Month", amount: 25000 }]
  }
];

// ======================================================
// DUMMY TRAINERS
// ======================================================
const trainers = [
  {
    name: "Umar Farooq",
    specialty: "CrossFit",
    image: "https://i.pravatar.cc/150?img=33",
    phone: "+92 300 1111111",
    status: "Active",
    members: 12
  },
  {
    name: "Bilal Ahmed",
    specialty: "Weightlifting",
    image: "https://i.pravatar.cc/150?img=12",
    phone: "+92 301 2222222",
    status: "Active",
    members: 8
  },
  {
    name: "Hamza Tariq",
    specialty: "Cardio & HIIT",
    image: "https://i.pravatar.cc/150?img=44",
    phone: "+92 302 3333333",
    status: "Active",
    members: 10
  },
  {
    name: "Fahad Mustafa",
    specialty: "Martial Arts",
    image: "https://i.pravatar.cc/150?img=59",
    phone: "+92 303 4444444",
    status: "Active",
    members: 6
  }
];

// ======================================================
// COMPONENT
// ======================================================
export default function DashboardHome() {
  const [members, setMembers] = useState(initialMembers);
  const [transactions] = useState(initialTransactions);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isTrainersModalOpen, setIsTrainersModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedTxn, setSelectedTxn] = useState(null);

  const [revenuePeriod, setRevenuePeriod] = useState("Last 6 Months");
  const [chartData, setChartData] = useState(revenueByPeriod["Last 6 Months"]);

  const [newMember, setNewMember] = useState({
    name: "",
    plan: "Gold Membership",
    phone: "",
    email: ""
  });

  const [toast, setToast] = useState(null);

  // ======================================================
  // TOAST
  // ======================================================
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ======================================================
  // CHART PERIOD CHANGE
  // ======================================================
  const handlePeriodChange = (e) => {
    const period = e.target.value;
    setRevenuePeriod(period);
    setChartData(revenueByPeriod[period] || []);
  };

  // ======================================================
  // EXPORT CSV
  // ======================================================
  const handleExport = () => {
    const csvContent =
      "Name,Plan,Join Date,Phone,Email\n" +
      members
        .map(
          (e) =>
            `"${e.name}","${e.plan}","${e.date}","${e.phone || ""}","${
              e.email || ""
            }"`
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `kinetix_members_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("Members report exported as CSV.", "success");
  };

  // ======================================================
  // ADD MEMBER
  // ======================================================
  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name.trim()) {
      showToast("Member name is required.", "error");
      return;
    }

    const imageId = Math.floor(Math.random() * 70);
    const member = {
      id: Date.now(),
      name: newMember.name.trim(),
      plan: newMember.plan,
      date: "Just Now",
      phone: newMember.phone || "-",
      email: newMember.email || "-",
      image: `https://i.pravatar.cc/150?img=${imageId}`
    };

    setMembers([member, ...members]);
    setIsAddModalOpen(false);
    setNewMember({ name: "", plan: "Gold Membership", phone: "", email: "" });
    showToast(`Member "${member.name}" added successfully.`, "success");
  };

  return (
    <div className="dashboard-home-container">
      {/* TOAST */}
      {toast && (
        <div className={`dh-toast ${toast.type}`}>
          {toast.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* ================= HEADER ================= */}
      <div className="dh-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome back, Admin! Here's what's happening at KINETIX Fitness Club
            today.
          </p>
        </div>
        <div className="dh-header-actions">
          <button
            type="button"
            className="dh-btn dh-btn-outline"
            onClick={handleExport}
          >
            <FileText size={16} /> Export Report
          </button>
          <button
            type="button"
            className="dh-btn dh-btn-primary"
            onClick={() => setIsAddModalOpen(true)}
          >
            <UserPlus size={16} /> Add Member
          </button>
        </div>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="dh-stats-grid">
        <Link to="/members" className="dh-stat-card clickable">
          <div className="stat-icon-wrapper green">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-title">Total Members</span>
            <div className="stat-value-row">
              <h2>1,248</h2>
              <span className="stat-trend up">
                <ArrowUpRight size={14} /> 12%
              </span>
            </div>
          </div>
          <ChevronRight size={18} className="stat-card-arrow" />
        </Link>

        <Link to="/billing/invoices" className="dh-stat-card clickable">
          <div className="stat-icon-wrapper blue">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-title">Total Revenue</span>
            <div className="stat-value-row">
              <h2>Rs 8.4 Lakh</h2>
              <span className="stat-trend up">
                <ArrowUpRight size={14} /> 8.5%
              </span>
            </div>
          </div>
          <ChevronRight size={18} className="stat-card-arrow" />
        </Link>

        <div
          className="dh-stat-card clickable"
          onClick={() => setIsTrainersModalOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setIsTrainersModalOpen(true);
            }
          }}
        >
          <div className="stat-icon-wrapper yellow">
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-title">Active Trainers</span>
            <div className="stat-value-row">
              <h2>24</h2>
              <span className="stat-trend down">
                <ArrowDownRight size={14} /> 2%
              </span>
            </div>
          </div>
          <ChevronRight size={18} className="stat-card-arrow" />
        </div>

        <Link to="/reports" className="dh-stat-card clickable">
          <div className="stat-icon-wrapper purple">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-title">Profit Margin</span>
            <div className="stat-value-row">
              <h2>41.7%</h2>
              <span className="stat-trend up">
                <ArrowUpRight size={14} /> 4%
              </span>
            </div>
          </div>
          <ChevronRight size={18} className="stat-card-arrow" />
        </Link>
      </div>

      {/* ================= MIDDLE SECTION ================= */}
      <div className="dh-middle-grid">
        <div className="dh-chart-card">
          <div className="dh-card-header">
            <div>
              <h3>Revenue Growth</h3>
              <p>Monthly revenue performance (PKR)</p>
            </div>
            <select
              className="dh-chart-select"
              value={revenuePeriod}
              onChange={handlePeriodChange}
            >
              <option>Last 6 Months</option>
              <option>Last Year</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <AreaChart
                data={chartData}
                margin={{ top: 20, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorRevenue"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#03ea04"
                      stopOpacity={0.45}
                    />
                    <stop
                      offset="95%"
                      stopColor="#03ea04"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#1f2937"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#888", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#888", fontSize: 12 }}
                  tickFormatter={(val) => `${val / 1000}K`}
                />
                <RechartsTooltip
                  cursor={{
                    stroke: "#03ea04",
                    strokeWidth: 1,
                    strokeDasharray: "3 3"
                  }}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #03ea04",
                    background: "#0a0d0b",
                    color: "#fff"
                  }}
                  formatter={(value) => [
                    `Rs ${value.toLocaleString()}`,
                    "Revenue"
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#03ea04"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dh-quick-actions-card">
          <div className="dh-card-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="qa-list">
            <Link to="/members" className="qa-item dh-btn-3d">
              <div className="qa-icon green">
                <UserPlus size={20} />
              </div>
              <div className="qa-text">
                <h4>Add New Member</h4>
                <p>Register a new gym member</p>
              </div>
              <ChevronRight size={18} className="qa-arrow" />
            </Link>

            <Link to="/billing/invoices" className="qa-item dh-btn-3d">
              <div className="qa-icon blue">
                <CreditCard size={20} />
              </div>
              <div className="qa-text">
                <h4>Create Invoice</h4>
                <p>Generate a new bill or invoice</p>
              </div>
              <ChevronRight size={18} className="qa-arrow" />
            </Link>

            <Link to="/batch-schedule" className="qa-item dh-btn-3d">
              <div className="qa-icon purple">
                <Dumbbell size={20} />
              </div>
              <div className="qa-text">
                <h4>Update Schedule</h4>
                <p>Manage classes and batches</p>
              </div>
              <ChevronRight size={18} className="qa-arrow" />
            </Link>

            <Link to="/settings" className="qa-item dh-btn-3d">
              <div className="qa-icon yellow">
                <Settings size={20} />
              </div>
              <div className="qa-text">
                <h4>App Settings</h4>
                <p>Configure dashboard preferences</p>
              </div>
              <ChevronRight size={18} className="qa-arrow" />
            </Link>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="dh-bottom-grid">
        <div className="dh-table-card">
          <div className="dh-card-header">
            <h3>Recently Joined Members</h3>
            <Link to="/members" className="dh-view-all dh-btn-3d-sm">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="dh-list">
            {members.slice(0, 4).map((member) => (
              <div
                className="dh-list-item clickable"
                key={member.id}
                onClick={() => setSelectedMember(member)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedMember(member);
                  }
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="dh-avatar"
                />
                <div className="dh-item-info">
                  <h4>{member.name}</h4>
                  <p>{member.plan}</p>
                </div>
                <span className="dh-date">{member.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dh-table-card">
          <div className="dh-card-header">
            <h3>Recent Transactions</h3>
            <Link to="/billing/bills" className="dh-view-all dh-btn-3d-sm">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="dh-list">
            {transactions.map((txn) => (
              <div
                className="dh-list-item clickable"
                key={txn.id}
                onClick={() => setSelectedTxn(txn)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedTxn(txn);
                  }
                }}
              >
                <div
                  className={`dh-txn-icon ${
                    txn.status === "Paid" ? "paid" : "pending"
                  }`}
                >
                  <DollarSign size={18} />
                </div>
                <div className="dh-item-info">
                  <h4>{txn.member}</h4>
                  <p>{txn.id}</p>
                </div>
                <div className="dh-txn-amount">
                  <h4>{txn.amount}</h4>
                  <span className={`status-${txn.status.toLowerCase()}`}>
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= ADD MEMBER MODAL ================= */}
      {isAddModalOpen && (
        <div
          className="rp-modal-backdrop"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div className="rp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rp-modal-header">
              <h2>Add New Member</h2>
              <button
                type="button"
                className="dh-modal-close"
                onClick={() => setIsAddModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddMember}>
              <div className="rp-form-group" style={{ marginBottom: "16px" }}>
                <label>MEMBER NAME *</label>
                <input
                  type="text"
                  className="rp-input"
                  placeholder="e.g. Muhammad Ali"
                  required
                  value={newMember.name}
                  onChange={(e) =>
                    setNewMember({ ...newMember, name: e.target.value })
                  }
                />
              </div>
              <div className="rp-form-group" style={{ marginBottom: "16px" }}>
                <label>MEMBERSHIP PLAN</label>
                <select
                  className="rp-input"
                  value={newMember.plan}
                  onChange={(e) =>
                    setNewMember({ ...newMember, plan: e.target.value })
                  }
                >
                  <option>Gold Membership</option>
                  <option>Silver Membership</option>
                  <option>Platinum Membership</option>
                </select>
              </div>
              <div className="rp-form-group" style={{ marginBottom: "16px" }}>
                <label>PHONE</label>
                <input
                  type="text"
                  className="rp-input"
                  placeholder="+92 300 1234567"
                  value={newMember.phone}
                  onChange={(e) =>
                    setNewMember({ ...newMember, phone: e.target.value })
                  }
                />
              </div>
              <div className="rp-form-group" style={{ marginBottom: "24px" }}>
                <label>EMAIL</label>
                <input
                  type="email"
                  className="rp-input"
                  placeholder="member@example.com"
                  value={newMember.email}
                  onChange={(e) =>
                    setNewMember({ ...newMember, email: e.target.value })
                  }
                />
              </div>
              <div className="rp-modal-actions">
                <button
                  type="button"
                  className="dh-btn dh-btn-outline flex-1"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="dh-btn dh-btn-primary flex-1">
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= TRAINERS MODAL ================= */}
      {isTrainersModalOpen && (
        <div
          className="rp-modal-backdrop"
          onClick={() => setIsTrainersModalOpen(false)}
        >
          <div className="rp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rp-modal-header">
              <h2>
                <Activity size={20} /> Active Trainers
              </h2>
              <button
                type="button"
                className="dh-modal-close"
                onClick={() => setIsTrainersModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div
              className="dh-list"
              style={{ maxHeight: "400px", overflowY: "auto" }}
            >
              {trainers.map((t, i) => (
                <div className="dh-list-item" key={i}>
                  <img src={t.image} alt={t.name} className="dh-avatar" />
                  <div className="dh-item-info">
                    <h4>{t.name}</h4>
                    <p>
                      {t.specialty} · {t.members} members
                    </p>
                  </div>
                  <span className="status-paid">Active</span>
                </div>
              ))}
            </div>
            <div className="rp-modal-actions" style={{ marginTop: "20px" }}>
              <Link
                to="/dashboard/trainers"
                className="dh-btn dh-btn-outline flex-1"
              >
                View All Trainers
              </Link>
              <button
                type="button"
                className="dh-btn dh-btn-primary flex-1"
                onClick={() => setIsTrainersModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MEMBER DETAIL MODAL ================= */}
      {selectedMember && (
        <div
          className="rp-modal-backdrop"
          onClick={() => setSelectedMember(null)}
        >
          <div className="rp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rp-modal-header">
              <h2>Member Details</h2>
              <button
                type="button"
                className="dh-modal-close"
                onClick={() => setSelectedMember(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="dh-modal-profile">
              <img
                src={selectedMember.image}
                alt={selectedMember.name}
                className="dh-modal-avatar"
              />
              <div>
                <h3>{selectedMember.name}</h3>
                <p>{selectedMember.plan}</p>
                <span className="dh-modal-joined">
                  Joined: {selectedMember.date}
                </span>
              </div>
            </div>

            <div className="dh-modal-info-grid">
              <div className="dh-modal-info-item">
                <Phone size={14} />
                <span>{selectedMember.phone || "-"}</span>
              </div>
              <div className="dh-modal-info-item">
                <Mail size={14} />
                <span>{selectedMember.email || "-"}</span>
              </div>
            </div>

            <div className="rp-modal-actions">
              <button
                type="button"
                className="dh-btn dh-btn-outline flex-1"
                onClick={() => setSelectedMember(null)}
              >
                Close
              </button>
              <Link
                to="/members"
                className="dh-btn dh-btn-primary flex-1"
                onClick={() => setSelectedMember(null)}
              >
                View in Members
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ================= TRANSACTION DETAIL MODAL ================= */}
      {selectedTxn && (
        <div
          className="rp-modal-backdrop"
          onClick={() => setSelectedTxn(null)}
        >
          <div className="rp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rp-modal-header">
              <h2>
                <Receipt size={20} /> Transaction Details
              </h2>
              <button
                type="button"
                className="dh-modal-close"
                onClick={() => setSelectedTxn(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="dh-txn-modal-info">
              <div className="dh-txn-modal-row">
                <span>Invoice No</span>
                <strong>{selectedTxn.id}</strong>
              </div>
              <div className="dh-txn-modal-row">
                <span>Customer</span>
                <strong>{selectedTxn.member}</strong>
              </div>
              <div className="dh-txn-modal-row">
                <span>Date</span>
                <strong>{selectedTxn.date}</strong>
              </div>
              <div className="dh-txn-modal-row">
                <span>Payment Method</span>
                <strong>{selectedTxn.method}</strong>
              </div>
            </div>

            <div className="dh-txn-modal-items">
              <div className="dh-txn-modal-items-title">Items</div>
              {selectedTxn.items.map((item, i) => (
                <div className="dh-txn-modal-item" key={i}>
                  <span>{item.desc}</span>
                  <strong>Rs {item.amount.toLocaleString()}</strong>
                </div>
              ))}
              <div className="dh-txn-modal-item total">
                <span>Total</span>
                <strong>Rs {selectedTxn.rawAmount.toLocaleString()}</strong>
              </div>
            </div>

            <div className="dh-txn-modal-status">
              <span
                className={`status-badge ${
                  selectedTxn.status === "Paid" ? "paid" : "pending"
                }`}
              >
                {selectedTxn.status === "Paid" ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <Clock size={14} />
                )}
                {selectedTxn.status}
              </span>
            </div>

            <div className="rp-modal-actions">
              <button
                type="button"
                className="dh-btn dh-btn-outline flex-1"
                onClick={() => setSelectedTxn(null)}
              >
                Close
              </button>
              <Link
                to="/billing/invoices"
                className="dh-btn dh-btn-primary flex-1"
                onClick={() => setSelectedTxn(null)}
              >
                Open in Invoices
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}