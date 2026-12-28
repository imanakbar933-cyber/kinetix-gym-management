import React from "react";
import { useNavigate } from "react-router-dom";
import { X, Minus, Plus, Trash2, ShoppingBag, Lock } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./CartDrawer.css";

const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    cart,
    updateQty,
    removeFromCart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const formatPKR = (n) => "Rs." + Number(n).toLocaleString("en-PK");

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  const handleViewCart = () => {
    setIsCartOpen(false);
    navigate("/checkout"); // ya /cart page alag bana sakte ho
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cart-drawer-header">
          <div className="cart-drawer-tabs">
            <button className="cart-tab active">
              Cart
              {cart.length > 0 && <sup>{cart.length}</sup>}
            </button>
            <button className="cart-tab" disabled>
              Recently viewed
            </button>
          </div>
          <button
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={48} />
            <h3>Your cart is empty</h3>
            <p>Add some products to get started.</p>
            <button
              className="cart-empty-btn"
              onClick={() => {
                setIsCartOpen(false);
                navigate("/shop");
              }}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping bar */}
            <div className="cart-shipping-bar">
              <p>You are eligible for free shipping.</p>
              <div className="cart-progress-line">
                <span style={{ width: "100%" }} />
              </div>
            </div>

            {/* Cart items */}
            <div className="cart-items">
              {cart.map((item, i) => (
                <div className="cart-item" key={`${item.id}-${item.size}-${item.style}`}>
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-info">
                    <span className="cart-item-brand">{item.brand}</span>
                    <h4>{item.name}</h4>
                    <p>{item.size} {item.style && `· ${item.style}`}</p>
                    <span className="cart-item-price">
                      {formatPKR(item.price)}
                    </span>

                    <div className="cart-item-bottom">
                      <div className="cart-qty">
                        <button
                          onClick={() =>
                            updateQty(item.id, item.size, item.style, item.qty - 1)
                          }
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() =>
                            updateQty(item.id, item.size, item.style, item.qty + 1)
                          }
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className="cart-remove"
                        onClick={() =>
                          removeFromCart(item.id, item.size, item.style)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* You may also like placeholder */}
            <div className="cart-extra">
              <span>You may also like</span>
              <div className="cart-extra-box"></div>
            </div>

            {/* Footer */}
            <div className="cart-footer">
              <div className="cart-note-row">
                <span>📝 Order note</span>
              </div>

              <div className="cart-total-row">
                <div>
                  <small>Tax included and shipping calculated at checkout</small>
                </div>
                <div className="cart-subtotal">
                  <small>Subtotal</small>
                  <strong>{formatPKR(subtotal)} PKR</strong>
                </div>
              </div>

              <div className="cart-footer-btns">
                <button className="btn-checkout" onClick={handleCheckout}>
                  <Lock size={16} /> Check out
                </button>
                <button className="btn-view-cart" onClick={handleViewCart}>
                  View cart
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;