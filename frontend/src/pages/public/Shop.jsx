import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Star, Search } from "lucide-react";
import { products } from "../../data/products";
import "./Shop.css";

const Shop = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || p.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const formatPKR = (n) => "Rs." + Number(n).toLocaleString("en-PK");

  return (
    <div className="shop-page">
      {/* Hero */}
      <div className="shop-hero">
        <h1>Buy Authentic Supplements in Pakistan</h1>
        <p>
          From muscle-building to recovery, Kinetix brings you Pakistan's best gym
          supplements to power every rep, set, and goal.
        </p>
      </div>

      {/* Filters */}
      <div className="shop-filters">
        <div className="shop-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search supplements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="shop-categories">
          {categories.map((c) => (
            <button
              key={c}
              className={`shop-cat-btn ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="shop-grid">
        {filtered.length === 0 ? (
          <div className="shop-empty">No products found.</div>
        ) : (
          filtered.map((p, index) => (
            <Link
              to={`/product/${p.id}`}
              key={p.id}
              className="shop-card"
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              {/* Image */}
              <div className="shop-card-media">
                <div className="shop-card-badges">
                  {p.badge && <span className="badge-green">{p.badge}</span>}
                  {p.discount > 0 && (
                    <span className="badge-dark">Save {p.discount}%</span>
                  )}
                </div>
                <div className="shop-card-rating">
                  <Star size={13} fill="#f59e0b" color="#f59e0b" /> {p.rating}
                </div>
                <img src={p.images?.[0]} alt={p.name} loading="lazy" />
              </div>

              {/* Body */}
              <div className="shop-card-body">
                <span className="shop-brand">{p.brand}</span>

                <div className="shop-card-title-row">
                  <h3>{p.name}</h3>
                  <div className="shop-price-box">
                    <span className="shop-price">
                      From {formatPKR(p.price)}
                    </span>
                    {p.oldPrice > p.price && (
                      <span className="shop-old-price">
                        {formatPKR(p.oldPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Features — clean pills */}
              <div className="shop-card-features">
                {(p.features || []).slice(0, 3).map((f, i) => (
                  <div className="shop-feature" key={i}>
                    <span className="feature-icon">{f.icon}</span>
                    <div className="feature-text">
                      <strong>{f.title}</strong>
                      <small>{f.subtitle}</small>
                    </div>
                  </div>
                ))}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Shop;