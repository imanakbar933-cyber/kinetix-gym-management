import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

const PAYMENT_METHODS = ["Cash", "Bank", "Online"];

const AddExpense = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    category: CATEGORIES[0].name,
    subCategory: CATEGORIES[0].items[0],
    title: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "Cash",
    paidTo: "",
    description: "",
    receipt: null,
  });

  useEffect(() => {
    if (!isEdit) return;
    try {
      const saved = JSON.parse(localStorage.getItem("kinetix_expenses") || "[]");
      const found = saved.find((e) => String(e.id) === String(id));
      if (found) setForm(found);
    } catch (err) {
      console.error("Expense load error:", err);
    }
  }, [id, isEdit]);

  const handleCategoryChange = (catName) => {
    const cat = CATEGORIES.find((c) => c.name === catName);
    setForm({ ...form, category: catName, subCategory: cat.items[0] });
  };

  const handleReceipt = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, receipt: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const amountNum = Number(form.amount);

    if (!form.title || !form.amount || !form.paidTo) {
      alert("Title, Amount aur Paid To zaroori hain!");
      return;
    }

    if (form.category === "Staff Expenses" && amountNum > 50000) {
      alert("Staff salary 50,000 se zyada nahi ho sakti!");
      return;
    }

    if (form.category === "Utility Expenses" && amountNum < 5000) {
      alert("Utility bills 5,000 se kam nahi ho sakti!");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("kinetix_expenses") || "[]");

    if (isEdit) {
      const updated = saved.map((e) =>
        String(e.id) === String(id) ? { ...form, id: e.id, amount: amountNum } : e
      );
      localStorage.setItem("kinetix_expenses", JSON.stringify(updated));
    } else {
      const updated = [...saved, { ...form, id: Date.now(), amount: amountNum }];
      localStorage.setItem("kinetix_expenses", JSON.stringify(updated));
    }

    navigate("/billing/expenses");
  };

  return (
    <div className="expenses-page">
      {/* Header — Arrow left, Title center */}
      <div className="expenses-header expense-form-header">
        <button
          className="expense-back-arrow"
          onClick={() => navigate("/billing/expenses")}
          title="Back to Expenses"
          aria-label="Back to Expenses"
        >
          ←
        </button>

        <div className="expense-form-title">
          <h1>{isEdit ? "Edit Expense" : "Add Expense"}</h1>
          <p>{isEdit ? "Update expense details." : "Record a new gym business expense."}</p>
        </div>
      </div>

      {/* Form card */}
      <div className="expenses-form-card">
        <div className="form-row">
          <div className="form-group">
            <label>Expense Category</label>
            <select value={form.category} onChange={(e) => handleCategoryChange(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Sub Category</label>
            <select
              value={form.subCategory}
              onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
            >
              {CATEGORIES.find((c) => c.name === form.category)?.items.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Expense Title</label>
            <input
              type="text"
              placeholder="e.g. October Electricity Bill"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>
              Amount (PKR)
              {form.category === "Staff Expenses" && <span className="hint"> — max 50,000</span>}
              {form.category === "Utility Expenses" && <span className="hint"> — min 5,000</span>}
            </label>
            <input
              type="number"
              placeholder="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Payment Method</label>
            <select
              value={form.paymentMethod}
              onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Paid To</label>
          <input
            type="text"
            placeholder="Vendor / Person name"
            value={form.paidTo}
            onChange={(e) => setForm({ ...form, paidTo: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="3"
            placeholder="Expense details..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Upload Receipt</label>
          <input type="file" accept="image/*" onChange={handleReceipt} />
          {form.receipt && (
            <img src={form.receipt} alt="Receipt" className="receipt-preview" />
          )}
        </div>

        <div className="form-actions">
          <button className="btn-cancel" onClick={() => navigate("/billing/expenses")}>
            Cancel
          </button>
          <button className="btn-save" onClick={handleSave}>
            {isEdit ? "Update Expense" : "Add Expense"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;