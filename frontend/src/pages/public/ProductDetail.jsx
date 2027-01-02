import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, ShoppingCart, Zap } from "lucide-react";
import { products } from "../../data/products";
import { useCart } from "../../components/context/CartContext";
import "./Shop.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === String(id));

  const { addToCart } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [selectedStyle, setSelectedStyle] = useState(product?.styles?.[0] || "");
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="product-detail-notfound">
        <h2>Product not found</h2>
        <Link to="/shop" className="shop-back-link">← Back to Shop</Link>
      </div>
    );
  }

  const formatPKR = (n) => "Rs." + Number(n).toLocaleString("en-PK");

  const handleAddToCart = () => {
    addToCart(product, qty, selectedSize, selectedStyle);
  };

  const handleBuyNow = () => {
    addToCart(product, qty, selectedSize, selectedStyle);
    navigate("/checkout");
  };

  return (
    <div className="product-detail-page">
      <Link to="/shop" className="product-back">← Back to Shop</Link>

      <div className="product-detail-layout">
        {/* Gallery */}
        <div className="product-gallery">
          <div className="product-main-image">
            <img src={product.images?.[activeImage]} alt={product.name} />
          </div>
          {product.images?.length > 1 && (
            <div className="product-thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`product-thumb ${i === activeImage ? "active" : ""}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-info">
          <span className="product-brand">{product.brand}</span>
          <h1 className="product-title">{product.name}</h1>

          <div className="product-rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < Math.round(product.rating) ? "#f59e0b" : "transparent"}
                color="#f59e0b"
              />
            ))}
            <span>{product.rating} (12)</span>
          </div>

          {product.sizes?.length > 0 && (
            <div className="product-option">
              <label>Size: {selectedSize}</label>
              <div className="option-row">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`option-btn ${selectedSize === s ? "active" : ""}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.styles?.length > 0 && (
            <div className="product-option">
              <label>Style: {selectedStyle}</label>
              <div className="option-row">
                {product.styles.map((s) => (
                  <button
                    key={s}
                    className={`option-btn ${selectedStyle === s ? "active" : ""}`}
                    onClick={() => setSelectedStyle(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product-price-row">
            <span className="product-price">{formatPKR(product.price)}</span>
            {product.oldPrice > product.price && (
              <span className="product-old-price">{formatPKR(product.oldPrice)}</span>
            )}
          </div>

          <div className="product-stock">
            <span className="dot-green"></span>
            {product.status === "Out of Stock"
              ? "Out of Stock"
              : "In stock, ready to ship"}
          </div>

          <div className="product-actions">
            <div className="qty-selector">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="btn-add-cart" onClick={handleAddToCart}>
              <ShoppingCart size={18} /> Add to cart
            </button>
          </div>

          <button className="btn-buy-now" onClick={handleBuyNow}>
            Buy it now
          </button>

          <div className="product-feature-list">
            {(product.features || []).map((f, i) => (
              <div key={i} className="product-feature-row">
                <span>{f.icon}</span>
                <strong>{f.title}</strong>
                <span>{f.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;