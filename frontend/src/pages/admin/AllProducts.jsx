import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Package,
  ArrowLeft,
  Save,
  Image as ImageIcon,
  RotateCcw,
  Warehouse,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  LayoutGrid,
  List
} from "lucide-react";

import "./AllProducts.css";

// ======================================================
// CATEGORIES
// ======================================================
const CATEGORIES = [
  "Supplements & Nutrition",
  "Gym Accessories",
  "Gym Clothing",
  "Drinks & Snacks",
  "Personal Care"
];

// ======================================================
// DUMMY GYM PRODUCTS (unique images)
// ======================================================
const initialProducts = [
  // ===== 1. SUPPLEMENTS & NUTRITION =====
  {
    id: 1,
    name: "Whey Protein",
    category: "Supplements & Nutrition",
    brand: "Optimum Nutrition",
    price: 18500,
    stock: 24,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Mass Gainer",
    category: "Supplements & Nutrition",
    brand: "MuscleTech",
    price: 14500,
    stock: 15,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Creatine",
    category: "Supplements & Nutrition",
    brand: "Optimum Nutrition",
    price: 5800,
    stock: 30,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Pre-Workout",
    category: "Supplements & Nutrition",
    brand: "Cellucor",
    price: 7800,
    stock: 8,
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    name: "BCAA",
    category: "Supplements & Nutrition",
    brand: "MuscleTech",
    price: 6500,
    stock: 18,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    name: "Protein Bars",
    category: "Supplements & Nutrition",
    brand: "Quest",
    price: 4200,
    stock: 40,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&h=400&fit=crop"
  },
  {
    id: 7,
    name: "Electrolyte Drinks",
    category: "Supplements & Nutrition",
    brand: "Gatorade",
    price: 2200,
    stock: 35,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=600&h=400&fit=crop"
  },

  // ===== 2. GYM ACCESSORIES =====
  {
    id: 8,
    name: "Shaker Bottle",
    category: "Gym Accessories",
    brand: "BlenderBottle",
    price: 1200,
    stock: 60,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1622629797619-c100e3e67e2e?w=600&h=400&fit=crop"
  },
  {
    id: 9,
    name: "Gym Gloves",
    category: "Gym Accessories",
    brand: "Harbinger",
    price: 3500,
    stock: 22,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&h=400&fit=crop"
  },
  {
    id: 10,
    name: "Wrist Wraps",
    category: "Gym Accessories",
    brand: "Rogue",
    price: 1800,
    stock: 45,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=400&fit=crop"
  },
  {
    id: 11,
    name: "Lifting Straps",
    category: "Gym Accessories",
    brand: "Harbinger",
    price: 1500,
    stock: 30,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600&h=400&fit=crop"
  },
  {
    id: 12,
    name: "Resistance Bands",
    category: "Gym Accessories",
    brand: "Fit Simplify",
    price: 2200,
    stock: 35,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&h=400&fit=crop"
  },
  {
    id: 13,
    name: "Skipping Rope",
    category: "Gym Accessories",
    brand: "Crossrope",
    price: 1600,
    stock: 50,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=600&h=400&fit=crop"
  },
  {
    id: 14,
    name: "Gym Belt",
    category: "Gym Accessories",
    brand: "Rogue",
    price: 5500,
    stock: 12,
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=600&h=400&fit=crop"
  },

  // ===== 3. GYM CLOTHING =====
  {
    id: 15,
    name: "Gym T-Shirt",
    category: "Gym Clothing",
    brand: "Nike",
    price: 3200,
    stock: 40,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop"
  },
  {
    id: 16,
    name: "Track Suit",
    category: "Gym Clothing",
    brand: "Adidas",
    price: 7800,
    stock: 18,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=400&fit=crop"
  },
  {
    id: 17,
    name: "Shorts",
    category: "Gym Clothing",
    brand: "Under Armour",
    price: 2800,
    stock: 35,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=400&fit=crop"
  },
  {
    id: 18,
    name: "Leggings",
    category: "Gym Clothing",
    brand: "Lululemon",
    price: 5500,
    stock: 25,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=400&fit=crop"
  },
  {
    id: 19,
    name: "Gym Socks",
    category: "Gym Clothing",
    brand: "Nike",
    price: 1500,
    stock: 60,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&h=400&fit=crop"
  },

  // ===== 4. DRINKS & SNACKS =====
  {
    id: 20,
    name: "Mineral Water",
    category: "Drinks & Snacks",
    brand: "Nestle",
    price: 100,
    stock: 200,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop"
  },
  {
    id: 21,
    name: "Energy Drink",
    category: "Drinks & Snacks",
    brand: "Red Bull",
    price: 350,
    stock: 120,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=600&h=400&fit=crop"
  },
  {
    id: 22,
    name: "Fresh Juice",
    category: "Drinks & Snacks",
    brand: "Fresh",
    price: 450,
    stock: 30,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=400&fit=crop"
  },
  {
    id: 23,
    name: "Protein Shake",
    category: "Drinks & Snacks",
    brand: "Kinetix Cafe",
    price: 800,
    stock: 25,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&h=400&fit=crop"
  },
  {
    id: 24,
    name: "Protein Cookies",
    category: "Drinks & Snacks",
    brand: "Lenny & Larry's",
    price: 2800,
    stock: 22,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=400&fit=crop"
  },
  {
    id: 25,
    name: "Healthy Snacks",
    category: "Drinks & Snacks",
    brand: "RXBAR",
    price: 600,
    stock: 0,
    status: "Out of Stock",
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&h=400&fit=crop"
  },

  // ===== 5. PERSONAL CARE =====
  {
    id: 26,
    name: "Gym Towel",
    category: "Personal Care",
    brand: "Aquis",
    price: 1800,
    stock: 40,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=600&h=400&fit=crop"
  },
  {
    id: 27,
    name: "Shower Gel",
    category: "Personal Care",
    brand: "Dove",
    price: 1200,
    stock: 55,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop"
  },
  {
    id: 28,
    name: "Shampoo",
    category: "Personal Care",
    brand: "Head & Shoulders",
    price: 1500,
    stock: 45,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=600&h=400&fit=crop"
  },
  {
    id: 29,
    name: "Deodorant",
    category: "Personal Care",
    brand: "Nivea",
    price: 800,
    stock: 60,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=400&fit=crop"
  },
  {
    id: 30,
    name: "Hand Sanitizer",
    category: "Personal Care",
    brand: "Dettol",
    price: 450,
    stock: 80,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=600&h=400&fit=crop"
  }
];

const emptyForm = {
  name: "",
  category: "Supplements & Nutrition",
  brand: "",
  price: "",
  stock: "",
  status: "In Stock",
  image: ""
};

const BackButton = ({ onClick }) => (
  <button type="button" className="product-back-btn" onClick={onClick}>
    <ArrowLeft size={19} />
    Back to Products
  </button>
);

const AllProducts = () => {
  const [products, setProducts] = useState(initialProducts);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // VIEW MODE: "grid" ya "rows"
  const [viewMode, setViewMode] = useState("grid");

  const [screen, setScreen] = useState("list");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = viewMode === "grid" ? 9 : 10;

  const autoStatus = (stock) => {
    const s = Number(stock) || 0;
    if (s === 0) return "Out of Stock";
    if (s <= 10) return "Low Stock";
    return "In Stock";
  };

  const getStatusClass = (status) => {
    if (status === "In Stock") return "in-stock";
    if (status === "Low Stock") return "low-stock";
    return "out-stock";
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (selectedProduct?.id === id) {
        setSelectedProduct(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedProduct(null);
    setFormData({
      ...emptyForm,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=400&fit=crop"
    });
    setScreen("add");
  };

  const handleEditClick = (product) => {
    setSelectedProduct(product);
    setFormData({ ...product });
    setScreen("edit");
  };

  const handleViewClick = (product) => {
    setSelectedProduct(product);
    setScreen("view");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    const stockNum = Math.max(0, Number(formData.stock) || 0);
    const priceNum = Math.max(0, Number(formData.price) || 0);

    const cleaned = {
      ...formData,
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      price: priceNum,
      stock: stockNum,
      status: autoStatus(stockNum)
    };

    if (screen === "add") {
      const nextId =
        products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
      setProducts((prev) => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
    } else {
      setProducts((prev) =>
        prev.map((p) => (p.id === cleaned.id ? cleaned : p))
      );
      setSelectedProduct(cleaned);
    }
    setScreen("list");
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory =
        categoryFilter === "All" || p.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All" || p.status === statusFilter;
      if (!matchesCategory || !matchesStatus) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    categoryFilter !== "All" ||
    statusFilter !== "All";

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="product-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="product-page-header product-page-header-single">
          <div>
            <h1>{screen === "add" ? "Add New Product" : "Edit Product"}</h1>
            <p>
              {screen === "add"
                ? "Add a new product to KINETIX inventory."
                : "Update the selected product's information."}
            </p>
          </div>
        </div>

        <div className="product-form-card">
          <form onSubmit={handleSaveForm} className="product-form">
            <div className="product-form-section">
              <Package size={19} />
              Basic Information
            </div>

            <div className="product-form-row">
              <div className="product-form-group">
                <label>Product Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Whey Protein"
                />
              </div>

              <div className="product-form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="product-form-row">
              <div className="product-form-group">
                <label>Brand</label>
                <input
                  required
                  type="text"
                  value={formData.brand}
                  onChange={(e) =>
                    setFormData({ ...formData, brand: e.target.value })
                  }
                  placeholder="e.g. Optimum Nutrition"
                />
              </div>

              <div className="product-form-group">
                <label>Price (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="product-form-section">
              <Warehouse size={19} />
              Inventory
            </div>

            <div className="product-form-row">
              <div className="product-form-group">
                <label>Stock Quantity</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: e.target.value })
                  }
                />
              </div>

              <div className="product-form-group">
                <label>Status (auto)</label>
                <input
                  type="text"
                  value={autoStatus(formData.stock)}
                  readOnly
                />
              </div>
            </div>

            <div className="product-form-section">
              <ImageIcon size={19} />
              Product Photo
            </div>

            <div className="product-form-group">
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

            <div className="product-form-actions">
              <button
                type="button"
                className="product-btn-cancel"
                onClick={() => setScreen("list")}
              >
                Cancel
              </button>
              <button type="submit" className="product-btn-primary">
                <Save size={18} />
                {screen === "add" ? "Save Product" : "Update Product"}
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
  if (screen === "view" && selectedProduct) {
    return (
      <motion.div
        className="product-page"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <div className="product-page-header product-page-header-single">
          <div>
            <h1>Product Details</h1>
            <p>Complete product and inventory information.</p>
          </div>
        </div>

        <div className="product-view-card">
          <div className="product-view-image">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <span
              className={`product-status ${getStatusClass(
                selectedProduct.status
              )}`}
            >
              {selectedProduct.status}
            </span>
          </div>

          <div className="product-view-info">
            <div className="product-view-title-row">
              <div>
                <h2>{selectedProduct.name}</h2>
                <p>{selectedProduct.brand}</p>
              </div>
              <button
                type="button"
                className="product-btn-primary"
                onClick={() => handleEditClick(selectedProduct)}
              >
                <Pencil size={18} />
                Edit Product
              </button>
            </div>

            <div className="product-view-grid">
              <div className="product-view-item">
                <span>Category</span>
                <strong>{selectedProduct.category}</strong>
              </div>
              <div className="product-view-item">
                <span>Price</span>
                <strong className="text-green">
                  PKR {Number(selectedProduct.price).toLocaleString()}
                </strong>
              </div>
              <div className="product-view-item">
                <span>Stock</span>
                <strong>{selectedProduct.stock} units</strong>
              </div>
              <div className="product-view-item">
                <span>Inventory Value</span>
                <strong>
                  PKR{" "}
                  {(
                    Number(selectedProduct.price) *
                    Number(selectedProduct.stock)
                  ).toLocaleString()}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // ======================================================
  // LIST SCREEN — GRID OR ROWS
  // ======================================================
  return (
    <motion.div
      className="product-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* HEADER */}
      <div className="product-page-header">
        <div>
          <h1>All Products</h1>
          <p>Manage gym products, supplements, clothing, drinks and personal care.</p>
        </div>

        <div className="product-header-actions">
          {/* VIEW TOGGLE */}
          <div className="product-view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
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
              className={`view-toggle-btn ${viewMode === "rows" ? "active" : ""}`}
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

          {/* ADD BUTTON */}
          <button
            type="button"
            className="product-btn-add"
            onClick={handleAddClick}
          >
            <Plus size={19} />
            Add New Product
          </button>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="product-toolbar">
        <div className="product-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products by name or brand..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="product-filters">
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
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
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="product-btn-reset"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* PRODUCTS — EMPTY */}
      {currentItems.length === 0 ? (
        <div className="product-empty">
          <ShoppingBag size={48} />
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* ===================== GRID VIEW ===================== */
        <div className="product-grid">
          <AnimatePresence>
            {currentItems.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <div className="product-card-image">
                  <img src={product.image} alt={product.name} />
                  <span
                    className={`product-status ${getStatusClass(
                      product.status
                    )}`}
                  >
                    {product.status}
                  </span>
                </div>

                <div className="product-card-body">
                  <div className="product-card-category">
                    {product.category}
                  </div>
                  <h3 className="product-card-name">{product.name}</h3>
                  <p className="product-card-brand">{product.brand}</p>

                  <div className="product-card-footer">
                    <div className="product-card-price">
                      PKR {Number(product.price).toLocaleString()}
                    </div>
                    <div className="product-card-stock">
                      {product.stock} in stock
                    </div>
                  </div>

                  <div className="product-card-actions">
                    <button
                      type="button"
                      className="product-action-btn view btn-3d-icon"
                      onClick={() => handleViewClick(product)}
                      title="View"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="product-action-btn edit btn-3d-icon"
                      onClick={() => handleEditClick(product)}
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="product-action-btn delete btn-3d-icon"
                      onClick={() => handleDelete(product.id)}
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
        <div className="product-rows-wrapper">
          <table className="product-rows-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Photo</th>
                <th>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {currentItems.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                  >
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-row-image"
                      />
                    </td>
                    <td className="product-row-name">{product.name}</td>
                    <td>
                      <span className="product-row-category">
                        {product.category}
                      </span>
                    </td>
                    <td>{product.brand}</td>
                    <td className="product-row-price">
                      PKR {Number(product.price).toLocaleString()}
                    </td>
                    <td>{product.stock} units</td>
                    <td>
                      <span
                        className={`product-status-inline ${getStatusClass(
                          product.status
                        )}`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td>
                      <div className="product-rows-actions">
                        <button
                          type="button"
                          className="product-action-btn view btn-3d-icon"
                          onClick={() => handleViewClick(product)}
                          title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          className="product-action-btn edit btn-3d-icon"
                          onClick={() => handleEditClick(product)}
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          className="product-action-btn delete btn-3d-icon"
                          onClick={() => handleDelete(product.id)}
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
      {filteredProducts.length > 0 && (
        <div className="product-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>
              {Math.min(indexOfLastItem, filteredProducts.length)}
            </strong>{" "}
            of <strong>{filteredProducts.length}</strong> products
          </span>

          <div className="product-pagination-controls">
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
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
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

export default AllProducts;