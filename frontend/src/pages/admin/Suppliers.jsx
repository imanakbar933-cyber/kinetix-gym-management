import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Building2,
  ArrowLeft,
  Save,
  RotateCcw,
  Phone,
  Mail,
  MapPin,
  User,
  ChevronLeft,
  ChevronRight,
  Truck,
  LayoutGrid,
  List,
  Package,
  CreditCard,
  Wallet,
  CalendarDays,
  Receipt,
  Star,
  Boxes,
  ClipboardList,
  History,
  PiggyBank,
  AlertCircle
} from "lucide-react";

import "./Suppliers.css";

// ======================================================
// STATUS OPTIONS
// ======================================================
const STATUSES = ["Active", "Preferred", "Inactive"];

// ======================================================
// SUPPLY CATEGORIES (Gym Vendor Types)
// ======================================================
const SUPPLY_CATEGORIES = [
  "Supplement Supplier",
  "Accessories Supplier",
  "Clothing Supplier",
  "Drinks Supplier"
];

// ======================================================
// DUMMY Suppliers DATA (Real Gym Suppliers)
// ======================================================
const initialSuppliers = [
  // ===== 1. SUPPLEMENT SUPPLIERS =====
  {
    id: 1,
    company: "Optimum Nutrition Pakistan",
    contact: "Imran Sheikh",
    phone: "+92 300 1112223",
    email: "imran@onpakistan.com",
    address: "Gulberg III, Lahore",
    supplies: "Supplement Supplier",
    products: ["Whey Protein", "Creatine", "BCAA", "Mass Gainer"],
    totalOrders: 45,
    totalPaid: 850000,
    totalDue: 45000,
    stockReceived: 320,
    lastOrderDate: "2026-12-18",
    status: "Preferred",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    company: "MuscleTech Distributors",
    contact: "Faisal Ahmed",
    phone: "+92 301 2223334",
    email: "faisal@muscletech.pk",
    address: "Clifton, Karachi",
    supplies: "Supplement Supplier",
    products: ["Mass Gainer", "Pre-Workout", "Creatine"],
    totalOrders: 30,
    totalPaid: 620000,
    totalDue: 25000,
    stockReceived: 210,
    lastOrderDate: "2026-12-15",
    status: "Active",
    image: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    company: "Rule 1 Proteins",
    contact: "Hassan Ali",
    phone: "+92 312 4455667",
    email: "hassan@rule1.pk",
    address: "Blue Area, Islamabad",
    supplies: "Supplement Supplier",
    products: ["Whey Protein", "Protein Bars"],
    totalOrders: 18,
    totalPaid: 380000,
    totalDue: 0,
    stockReceived: 150,
    lastOrderDate: "2026-12-20",
    status: "Active",
    image: "https://images.unsplash.com/photo-1695563761301-1b8f9e7a0c5a?w=300&h=300&fit=crop"
  },

  // ===== 2. ACCESSORIES SUPPLIERS =====
  {
    id: 4,
    company: "Gaiam Accessories",
    contact: "Sana Tariq",
    phone: "+92 303 4445556",
    email: "sana@gaiam.pk",
    address: "DHA, Lahore",
    supplies: "Accessories Supplier",
    products: ["Gym Gloves", "Resistance Bands", "Shaker Bottle"],
    totalOrders: 12,
    totalPaid: 180000,
    totalDue: 12000,
    stockReceived: 220,
    lastOrderDate: "2026-12-19",
    status: "Active",
    image: "https://images.unsplash.com/photo-1622629797619-c100e3e67e2e?w=300&h=300&fit=crop"
  },
  {
    id: 5,
    company: "Harbinger Gear",
    contact: "Bilal Raza",
    phone: "+92 304 5556667",
    email: "bilal@harbinger.pk",
    address: "Saddar, Rawalpindi",
    supplies: "Accessories Supplier",
    products: ["Lifting Straps", "Gym Belt", "Wrist Wraps"],
    totalOrders: 22,
    totalPaid: 340000,
    totalDue: 8500,
    stockReceived: 180,
    lastOrderDate: "2026-12-17",
    status: "Preferred",
    image: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    company: "BlenderBottle Pakistan",
    contact: "Ayesha Noor",
    phone: "+92 309 0001112",
    email: "ayesha@blenderbottle.pk",
    address: "Cantt, Multan",
    supplies: "Accessories Supplier",
    products: ["Shaker Bottle"],
    totalOrders: 10,
    totalPaid: 95000,
    totalDue: 0,
    stockReceived: 300,
    lastOrderDate: "2026-12-12",
    status: "Active",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=300&h=300&fit=crop"
  },

  // ===== 3. CLOTHING SUPPLIERS =====
  {
    id: 7,
    company: "Nike Sports Wear",
    contact: "Usman Ali",
    phone: "+92 304 5556667",
    email: "usman@nike-pk.com",
    address: "Clifton, Karachi",
    supplies: "Clothing Supplier",
    products: ["Gym T-Shirts", "Shorts", "Gym Socks"],
    totalOrders: 25,
    totalPaid: 540000,
    totalDue: 15000,
    stockReceived: 260,
    lastOrderDate: "2026-12-16",
    status: "Active",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop"
  },
  {
    id: 8,
    company: "Adidas Fitness Wear",
    contact: "Zainab Malik",
    phone: "+92 305 6677889",
    email: "zainab@adidas-pk.com",
    address: "F-7, Islamabad",
    supplies: "Clothing Supplier",
    products: ["Track Suits", "Leggings", "Shorts"],
    totalOrders: 20,
    totalPaid: 420000,
    totalDue: 0,
    stockReceived: 190,
    lastOrderDate: "2026-12-14",
    status: "Preferred",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop"
  },

  // ===== 4. DRINKS SUPPLIERS =====
  {
    id: 9,
    company: "Red Bull Pakistan",
    contact: "Hassan Malik",
    phone: "+92 305 6667778",
    email: "hassan@redbull.pk",
    address: "Gulberg, Lahore",
    supplies: "Drinks Supplier",
    products: ["Energy Drink", "Electrolyte Drinks"],
    totalOrders: 60,
    totalPaid: 240000,
    totalDue: 0,
    stockReceived: 800,
    lastOrderDate: "2026-12-21",
    status: "Preferred",
    image: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=300&h=300&fit=crop"
  },
  {
    id: 10,
    company: "Nestle Water",
    contact: "Zainab Iqbal",
    phone: "+92 306 7778889",
    email: "zainab@nestlewater.pk",
    address: "Saddar, Rawalpindi",
    supplies: "Drinks Supplier",
    products: ["Mineral Water"],
    totalOrders: 80,
    totalPaid: 120000,
    totalDue: 5000,
    stockReceived: 1500,
    lastOrderDate: "2026-12-20",
    status: "Active",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop"
  },
  {
    id: 11,
    company: "Fresh Juice Co.",
    contact: "Ahmed Siddiqui",
    phone: "+92 308 9990001",
    email: "ahmed@freshjuice.pk",
    address: "Model Town, Lahore",
    supplies: "Drinks Supplier",
    products: ["Fresh Juice"],
    totalOrders: 15,
    totalPaid: 85000,
    totalDue: 12000,
    stockReceived: 400,
    lastOrderDate: "2026-12-10",
    status: "Inactive",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop"
  }
];

const emptyForm = {
  company: "",
  contact: "",
  phone: "",
  email: "",
  address: "",
  supplies: "Supplement Supplier",
  products: "",
  totalOrders: "",
  totalPaid: "",
  totalDue: "",
  stockReceived: "",
  lastOrderDate: "",
  status: "Active",
  image: ""
};

const BackButton = ({ onClick }) => (
  <button type="button" className="supplier
  -back-btn" onClick={onClick}>
    <ArrowLeft size={19} />
    Back to Suppliers
  </button>
);

const Vendor = () => {
  const [Suppliers, setSuppliers] = useState(initialSuppliers);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewMode, setViewMode] = useState("grid");

  const [screen, setScreen] = useState("list");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = viewMode === "grid" ? 6 : 10;

  const getStatusClass = (status) => {
    if (status === "Preferred") return "preferred";
    if (status === "Active") return "active";
    return "inactive";
  };

  // ======================================================
  // SUMMARY STATS
  // ======================================================
  const summary = useMemo(() => {
    const totalSuppliers = Suppliers.length;
    const totalOrders = Suppliers.reduce(
      (sum, v) => sum + (Number(v.totalOrders) || 0),
      0
    );
    const totalPaid = Suppliers.reduce(
      (sum, v) => sum + (Number(v.totalPaid) || 0),
      0
    );
    const totalDue = Suppliers.reduce(
      (sum, v) => sum + (Number(v.totalDue) || 0),
      0
    );
    const totalStock = Suppliers.reduce(
      (sum, v) => sum + (Number(v.stockReceived) || 0),
      0
    );

    return { totalSuppliers, totalOrders, totalPaid, totalDue, totalStock };
  }, [Suppliers]);

  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      setSuppliers((prev) => prev.filter((v) => v.id !== id));
      if (selectedVendor?.id === id) {
        setSelectedVendor(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedVendor(null);
    setFormData({
      ...emptyForm,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=300&h=300&fit=crop"
    });
    setScreen("add");
  };

  const handleEditClick = (vendor) => {
    setSelectedVendor(vendor);
    setFormData({
      ...vendor,
      products: Array.isArray(vendor.products)
        ? vendor.products.join(", ")
        : vendor.products || ""
    });
    setScreen("edit");
  };

  const handleViewClick = (vendor) => {
    setSelectedVendor(vendor);
    setScreen("view");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();

    const ordersNum = Math.max(0, Number(formData.totalOrders) || 0);
    const paidNum = Math.max(0, Number(formData.totalPaid) || 0);
    const dueNum = Math.max(0, Number(formData.totalDue) || 0);
    const stockNum = Math.max(0, Number(formData.stockReceived) || 0);

    const productsArray = formData.products
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p);

    const cleaned = {
      ...formData,
      company: formData.company.trim(),
      contact: formData.contact.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      products: productsArray.length > 0 ? productsArray : ["-"],
      totalOrders: ordersNum,
      totalPaid: paidNum,
      totalDue: dueNum,
      stockReceived: stockNum
    };

    if (screen === "add") {
      const nextId =
        Suppliers.length > 0
          ? Math.max(...Suppliers.map((v) => v.id)) + 1
          : 1;
      setSuppliers((prev) => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
    } else {
      setSuppliers((prev) =>
        prev.map((v) => (v.id === cleaned.id ? cleaned : v))
      );
      setSelectedVendor(cleaned);
    }
    setScreen("list");
  };

  const filteredSuppliers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return Suppliers.filter((v) => {
      const matchesStatus =
        statusFilter === "All" || v.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        v.company.toLowerCase().includes(q) ||
        v.contact.toLowerCase().includes(q) ||
        v.phone.toLowerCase().includes(q) ||
        v.supplies.toLowerCase().includes(q)
      );
    });
  }, [Suppliers, searchQuery, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSuppliers.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredSuppliers.slice(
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
        className="vendor-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="vendor-page-header vendor-page-header-single">
          <div>
            <h1>{screen === "add" ? "Add New Vendor" : "Edit Vendor"}</h1>
            <p>
              {screen === "add"
                ? "Register a new supplier in KINETIX POS."
                : "Update the selected vendor's information."}
            </p>
          </div>
        </div>

        <div className="vendor-form-card">
          <form onSubmit={handleSaveForm} className="vendor-form">
            <div className="vendor-form-section">
              <Building2 size={19} />
              Vendor Information
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Company Name</label>
                <input
                  required
                  type="text"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="e.g. Optimum Nutrition Pakistan"
                />
              </div>

              <div className="vendor-form-group">
                <label>Contact Person</label>
                <input
                  required
                  type="text"
                  value={formData.contact}
                  onChange={(e) =>
                    setFormData({ ...formData, contact: e.target.value })
                  }
                  placeholder="e.g. Imran Sheikh"
                />
              </div>
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Phone</label>
                <input
                  required
                  type="text"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+92 300 1112223"
                />
              </div>

              <div className="vendor-form-group">
                <label>Email</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="e.g. vendor@example.com"
                />
              </div>
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Address</label>
                <input
                  required
                  type="text"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="e.g. Gulberg III, Lahore"
                />
              </div>

              <div className="vendor-form-group">
                <label>Vendor Type</label>
                <select
                  value={formData.supplies}
                  onChange={(e) =>
                    setFormData({ ...formData, supplies: e.target.value })
                  }
                >
                  {SUPPLY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group vendor-form-group-full">
                <label>Products Supplied (comma separated)</label>
                <input
                  required
                  type="text"
                  value={formData.products}
                  onChange={(e) =>
                    setFormData({ ...formData, products: e.target.value })
                  }
                  placeholder="e.g. Whey Protein, Creatine, BCAA"
                />
              </div>
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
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

              <div className="vendor-form-group">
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

            <div className="vendor-form-section">
              <ClipboardList size={19} />
              Purchase & Stock
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Total Orders</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalOrders}
                  onChange={(e) =>
                    setFormData({ ...formData, totalOrders: e.target.value })
                  }
                  placeholder="0"
                />
              </div>

              <div className="vendor-form-group">
                <label>Stock Received</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.stockReceived}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stockReceived: e.target.value
                    })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Last Order Date</label>
                <input
                  type="date"
                  value={formData.lastOrderDate}
                  onChange={(e) =>
                    setFormData({ ...formData, lastOrderDate: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="vendor-form-section">
              <Wallet size={19} />
              Payment Summary
            </div>

            <div className="vendor-form-row">
              <div className="vendor-form-group">
                <label>Total Paid (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalPaid}
                  onChange={(e) =>
                    setFormData({ ...formData, totalPaid: e.target.value })
                  }
                  placeholder="0"
                />
              </div>

              <div className="vendor-form-group">
                <label>Outstanding Balance (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalDue}
                  onChange={(e) =>
                    setFormData({ ...formData, totalDue: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="vendor-form-actions">
              <button
                type="button"
                className="vendor-btn-cancel"
                onClick={() => setScreen("list")}
              >
                Cancel
              </button>
              <button type="submit" className="vendor-btn-primary">
                <Save size={18} />
                {screen === "add" ? "Save Vendor" : "Update Vendor"}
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
  if (screen === "view" && selectedVendor) {
    return (
      <motion.div
        className="vendor-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="vendor-page-header vendor-page-header-single">
          <div>
            <h1>Vendor Details</h1>
            <p>Complete supplier and purchase history.</p>
          </div>
        </div>

        <div className="vendor-view-card">
          <div className="vendor-view-banner">
            <div className="vendor-view-banner-image">
              <img
                src={selectedVendor.image}
                alt={selectedVendor.company}
              />
            </div>

            <div className="vendor-view-banner-info">
              <div className="vendor-view-title-row">
                <div>
                  <h2>{selectedVendor.company}</h2>
                  <p>
                    {selectedVendor.contact} · {selectedVendor.supplies}
                  </p>
                </div>

                <span
                  className={`vendor-status-inline ${getStatusClass(
                    selectedVendor.status
                  )}`}
                >
                  {selectedVendor.status === "Preferred" && (
                    <Star size={12} fill="currentColor" />
                  )}
                  {selectedVendor.status}
                </span>
              </div>

              <div className="vendor-view-actions">
                <button
                  type="button"
                  className="vendor-btn-primary"
                  onClick={() => handleEditClick(selectedVendor)}
                >
                  <Pencil size={18} />
                  Edit Vendor
                </button>
              </div>
            </div>
          </div>

          <div className="vendor-view-body">
            {/* Contact Info */}
            <div className="vendor-view-section">
              <div className="vendor-view-section-title">
                <Building2 size={16} />
                Contact Information
              </div>

              <div className="vendor-view-grid">
                <div className="vendor-view-item">
                  <span>Contact Person</span>
                  <strong>
                    <User size={15} /> {selectedVendor.contact}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Phone</span>
                  <strong>
                    <Phone size={15} /> {selectedVendor.phone}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Email</span>
                  <strong>
                    <Mail size={15} /> {selectedVendor.email}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Address</span>
                  <strong>
                    <MapPin size={15} /> {selectedVendor.address}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Vendor Type</span>
                  <strong>{selectedVendor.supplies}</strong>
                </div>
              </div>
            </div>

            {/* Products Supplied */}
            <div className="vendor-view-section">
              <div className="vendor-view-section-title">
                <Boxes size={16} />
                Products Supplied
              </div>

              <div className="vendor-view-products">
                {selectedVendor.products.map((product, i) => (
                  <span key={i} className="vendor-product-chip">
                    <Package size={13} />
                    {product}
                  </span>
                ))}
              </div>
            </div>

            {/* Purchase Orders + Stock */}
            <div className="vendor-view-section">
              <div className="vendor-view-section-title">
                <ClipboardList size={16} />
                Purchase Orders & Stock
              </div>

              <div className="vendor-view-grid">
                <div className="vendor-view-item">
                  <span>Total Orders</span>
                  <strong>
                    <Truck size={15} /> {selectedVendor.totalOrders}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Stock Received</span>
                  <strong>
                    <Boxes size={15} /> {selectedVendor.stockReceived}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Last Order Date</span>
                  <strong>
                    <CalendarDays size={15} />{" "}
                    {selectedVendor.lastOrderDate || "-"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Payments */}
            <div className="vendor-view-section">
              <div className="vendor-view-section-title">
                <Wallet size={16} />
                Payment Summary
              </div>

              <div className="vendor-view-grid">
                <div className="vendor-view-item">
                  <span>Total Paid</span>
                  <strong className="text-green">
                    PKR {Number(selectedVendor.totalPaid).toLocaleString()}
                  </strong>
                </div>

                <div className="vendor-view-item">
                  <span>Outstanding Balance</span>
                  <strong
                    className={
                      Number(selectedVendor.totalDue) > 0
                        ? "text-red"
                        : "text-green"
                    }
                  >
                    PKR {Number(selectedVendor.totalDue).toLocaleString()}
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
      className="vendor-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* HEADER */}
      <div className="vendor-page-header">
        <div>
          <h1>Suppliers</h1>
          <p>
            Manage gym suppliers — Supplements, Accessories, Clothing & Drinks.
          </p>
        </div>

        <div className="vendor-header-actions">
          <div className="vendor-view-toggle">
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
            className="vendor-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} />
            Add New Vendor
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="vendor-summary">
        <div className="vendor-summary-card">
          <div className="vendor-summary-icon">
            <Building2 size={22} />
          </div>
          <div className="vendor-summary-body">
            <span>Total Suppliers</span>
            <strong>{summary.totalSuppliers}</strong>
          </div>
        </div>

        <div className="vendor-summary-card">
          <div className="vendor-summary-icon blue">
            <Truck size={22} />
          </div>
          <div className="vendor-summary-body">
            <span>Total Orders</span>
            <strong>{summary.totalOrders}</strong>
          </div>
        </div>

        <div className="vendor-summary-card">
          <div className="vendor-summary-icon green">
            <Wallet size={22} />
          </div>
          <div className="vendor-summary-body">
            <span>Total Paid</span>
            <strong>PKR {summary.totalPaid.toLocaleString()}</strong>
          </div>
        </div>

        <div className="vendor-summary-card">
          <div className="vendor-summary-icon red">
            <CreditCard size={22} />
          </div>
          <div className="vendor-summary-body">
            <span>Outstanding</span>
            <strong>PKR {summary.totalDue.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="vendor-toolbar">
        <div className="vendor-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by company, contact, phone or type..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="vendor-filters">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Preferred">Preferred</option>
            <option value="Inactive">Inactive</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="vendor-btn-reset"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Suppliers */}
      {currentItems.length === 0 ? (
        <div className="vendor-empty">
          <Building2 size={48} />
          <h3>No Suppliers found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* ===================== GRID VIEW (HORIZONTAL CARDS) ===================== */
        <div className="vendor-grid">
          <AnimatePresence>
            {currentItems.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                className="vendor-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                {/* LEFT: image + status */}
                <div className="vendor-card-left">
                  <img
                    src={vendor.image}
                    alt={vendor.company}
                    className="vendor-card-avatar"
                  />
                  <span
                    className={`vendor-status ${getStatusClass(
                      vendor.status
                    )}`}
                  >
                    {vendor.status === "Preferred" && (
                      <Star size={10} fill="currentColor" />
                    )}
                    {vendor.status}
                  </span>
                </div>

                {/* RIGHT: details */}
                <div className="vendor-card-right">
                  <div className="vendor-card-title-row">
                    <h3 className="vendor-card-name">{vendor.company}</h3>
                    <span className="vendor-card-type">{vendor.supplies}</span>
                  </div>

                  <p className="vendor-card-contact">
                    <User size={13} /> {vendor.contact}
                  </p>

                  <div className="vendor-card-info">
                    <span>
                      <Phone size={13} /> {vendor.phone}
                    </span>
                    <span>
                      <MapPin size={13} /> {vendor.address}
                    </span>
                  </div>

                  {/* Products chips */}
                  <div className="vendor-card-products">
                    {vendor.products.slice(0, 3).map((p, i) => (
                      <span key={i} className="vendor-card-chip">
                        {p}
                      </span>
                    ))}
                    {vendor.products.length > 3 && (
                      <span className="vendor-card-chip vendor-card-chip-more">
                        +{vendor.products.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Stats row */}
                  <div className="vendor-card-stats">
                    <div className="vendor-card-stat">
                      <span>Orders</span>
                      <strong>{vendor.totalOrders}</strong>
                    </div>
                    <div className="vendor-card-stat">
                      <span>Stock</span>
                      <strong>{vendor.stockReceived}</strong>
                    </div>
                    <div className="vendor-card-stat">
                      <span>Paid</span>
                      <strong className="text-green">
                        PKR {Number(vendor.totalPaid).toLocaleString()}
                      </strong>
                    </div>
                    <div className="vendor-card-stat">
                      <span>Due</span>
                      <strong
                        className={
                          Number(vendor.totalDue) > 0
                            ? "text-red"
                            : "text-green"
                        }
                      >
                        PKR {Number(vendor.totalDue).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="vendor-card-actions">
                    <button
                      type="button"
                      className="vendor-action-btn view btn-3d-icon"
                      onClick={() => handleViewClick(vendor)}
                      title="View"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="vendor-action-btn edit btn-3d-icon"
                      onClick={() => handleEditClick(vendor)}
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="vendor-action-btn delete btn-3d-icon"
                      onClick={() => handleDelete(vendor.id)}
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
        <div className="vendor-rows-wrapper">
          <table className="vendor-rows-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Phone</th>
                
                <th>Products</th>
                <th>Orders</th>
                <th>Paid</th>
                <th>Due</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {currentItems.map((vendor, index) => (
                  <motion.tr
                    key={vendor.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                  >
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td>
                      <div className="vendor-row-company">
                        <img
                          src={vendor.image}
                          alt={vendor.company}
                          className="vendor-row-image"
                        />
                        <span className="vendor-row-name">
                          {vendor.company}
                        </span>
                      </div>
                    </td>
                   <td>{vendor.contact}</td>
<td>{vendor.phone}</td>
<td>
  <span className="vendor-row-products">
    {vendor.products.slice(0, 2).join(", ")}
    {vendor.products.length > 2 && " ..."}
  </span>
</td>
                    <td>{vendor.totalOrders}</td>
                    <td className="vendor-row-price">
                      PKR {Number(vendor.totalPaid).toLocaleString()}
                    </td>
                    <td
                      className={
                        Number(vendor.totalDue) > 0
                          ? "vendor-row-due"
                          : "vendor-row-price"
                      }
                    >
                      PKR {Number(vendor.totalDue).toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`vendor-status-inline ${getStatusClass(
                          vendor.status
                        )}`}
                      >
                        {vendor.status === "Preferred" && (
                          <Star size={10} fill="currentColor" />
                        )}
                        {vendor.status}
                      </span>
                    </td>
                    <td>
                      <div className="vendor-rows-actions">
                        <button
                          type="button"
                          className="vendor-action-btn view btn-3d-icon"
                          onClick={() => handleViewClick(vendor)}
                          title="View"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="vendor-action-btn edit btn-3d-icon"
                          onClick={() => handleEditClick(vendor)}
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="vendor-action-btn delete btn-3d-icon"
                          onClick={() => handleDelete(vendor.id)}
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
      {filteredSuppliers.length > 0 && (
        <div className="vendor-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>
              {Math.min(indexOfLastItem, filteredSuppliers.length)}
            </strong>{" "}
            of <strong>{filteredSuppliers.length}</strong> Suppliers
          </span>

          <div className="vendor-pagination-controls">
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

export default Vendor;