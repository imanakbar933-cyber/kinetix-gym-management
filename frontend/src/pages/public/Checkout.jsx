import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, HelpCircle, Truck, CreditCard } from "lucide-react";
import { useCart } from "../../components/context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();

  const [form, setForm] = useState({
    email: "",
    country: "Pakistan",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    phone: "",
    saveInfo: false,
    whatsapp: false,
    payment: "card",
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
  });

  const [placed, setPlaced] = useState(false);

  const formatPKR = (n) => "PKR " + Number(n).toLocaleString("en-PK");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.firstName || !form.address || !form.city || !form.phone) {
      alert("Please fill all required fields.");
      return;
    }
    if (form.payment === "card" && (!form.cardNumber || !form.expiry || !form.cvv || !form.cardName)) {
      alert("Please fill card details.");
      return;
    }

    // Simulate order placement
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="checkout-success">
        <div className="success-box">
          <div className="success-icon">✓</div>
          <h1>Order Placed!</h1>
          <p>Thank you for your purchase. We'll send a confirmation email shortly.</p>
          <button onClick={() => navigate("/shop")}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-grid">
        {/* LEFT — Form */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          {/* Contact */}
          <h2>Contact</h2>
          <div className="form-field">
            <input
              type="email"
              name="email"
              placeholder="Email or mobile phone number"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <label className="check-line">
            <input type="checkbox" name="whatsapp" checked={form.whatsapp} onChange={handleChange} />
            <span>Email me with news and offers</span>
          </label>

          {/* Delivery */}
          <h2>Delivery</h2>
          <select name="country" value={form.country} onChange={handleChange}>
            <option>Pakistan</option>
            <option>United Arab Emirates</option>
            <option>Saudi Arabia</option>
          </select>

          <div className="form-row">
            <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
            <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} />
          </div>
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
          <input name="apartment" placeholder="Apartment, suite, etc. (optional)" value={form.apartment} onChange={handleChange} />
          <div className="form-row">
            <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
            <input name="postalCode" placeholder="Postal code" value={form.postalCode} onChange={handleChange} />
          </div>
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />

          <label className="check-line">
            <input type="checkbox" name="saveInfo" checked={form.saveInfo} onChange={handleChange} />
            <span>Save this information for next time</span>
          </label>
          <label className="check-line">
            <input type="checkbox" name="whatsapp" checked={form.whatsapp} onChange={handleChange} />
            <span>Message me on WhatsApp with news and offers</span>
          </label>

          {/* Shipping */}
          <h2>Shipping method</h2>
          <div className="shipping-option active">
            <div>
              <strong>Free Delivery 🚚</strong>
              <small>Delivery in 3-5 Working Days</small>
            </div>
            <span>FREE</span>
          </div>

          {/* Payment */}
          <h2>Payment</h2>
          <p className="checkout-secure-note">All transactions are secure and encrypted.</p>

          <div className={`payment-option ${form.payment === "card" ? "active" : ""}`}>
            <label className="payment-radio">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={form.payment === "card"}
                onChange={handleChange}
              />
              <span>Debit | Credit Cards</span>
              <div className="card-logos">
                <span>VISA</span>
                <span>MC</span>
                <span>AMEX</span>
              </div>
            </label>

            {form.payment === "card" && (
              <div className="payment-card-fields">
                <div className="input-with-icon">
                  <input
                    name="cardNumber"
                    placeholder="Card number"
                    value={form.cardNumber}
                    onChange={handleChange}
                  />
                  <Lock size={15} />
                </div>
                <div className="form-row">
                  <input
                    name="expiry"
                    placeholder="Expiration date (MM / YY)"
                    value={form.expiry}
                    onChange={handleChange}
                  />
                  <div className="input-with-icon">
                    <input
                      name="cvv"
                      placeholder="Security code"
                      value={form.cvv}
                      onChange={handleChange}
                    />
                    <HelpCircle size={15} />
                  </div>
                </div>
                <input
                  name="cardName"
                  placeholder="Name on card"
                  value={form.cardName}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          <div className={`payment-option ${form.payment === "cod" ? "active" : ""}`}>
            <label className="payment-radio">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={form.payment === "cod"}
                onChange={handleChange}
              />
              <span>Cash on Delivery (COD)</span>
            </label>
          </div>

          <button type="submit" className="checkout-place-btn">
            <Lock size={16} /> Place Order — {formatPKR(subtotal)}
          </button>
        </form>

        {/* RIGHT — Order Summary */}
        <aside className="checkout-summary">
          <div className="summary-items">
            {cart.length === 0 ? (
              <p className="summary-empty">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div className="summary-item" key={`${item.id}-${item.size}-${item.style}`}>
                  <div className="summary-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="summary-item-info">
                    <strong>{item.brand}</strong>
                    <p>{item.name}</p>
                    <small>{item.size} {item.style && `· ${item.style}`}</small>
                  </div>
                  <span className="summary-item-price">{formatPKR(item.price * item.qty)}</span>
                </div>
              ))
            )}
          </div>

          <div className="summary-discount">
            <input type="text" placeholder="Discount code" />
            <button type="button">Apply</button>
          </div>

          <div className="summary-totals">
            <div>
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div>
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="summary-total-row">
              <strong>Total</strong>
              <strong>{formatPKR(subtotal)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;