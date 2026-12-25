import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  FileSpreadsheet,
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
  Package,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Printer,
  Download,
  Send,
  Ban,
  Receipt,
  History,
  Banknote,
  Mail,
  MessageCircle,
  Copy
} from "lucide-react";

import "./Invoices.css";

// ======================================================
// CONSTANTS
// ======================================================
const PAYMENT_METHODS = ["Cash", "Card", "Bank Transfer", "Easypaisa", "JazzCash"];

const initialInvoices = [
  {
    id: 1,
    invoiceNo: "INV-00125",
    customer: "Ali Ahmed",
    memberId: "KTX-1025",
    phone: "+92 300 1234567",
    email: "ali.ahmed@example.com",
    date: "2026-12-23",
    items: [
      { desc: "Premium Membership", amount: 3500 },
      { desc: "Shaker Bottle", amount: 800 },
      { desc: "Gym Towel", amount: 600 }
    ],
    totalAmount: 4900,
    paid: 4900,
    due: 0,
    method: "Cash",
    status: "Paid",
    receipts: [
      { id: "R-001", date: "2026-12-23", amount: 4900, method: "Cash", note: "Full payment received" }
    ]
  },
  {
    id: 2,
    invoiceNo: "INV-00126",
    customer: "Fatima Noor",
    memberId: "KTX-1026",
    phone: "+92 302 3456789",
    email: "fatima.noor@example.com",
    date: "2026-12-22",
    items: [
      { desc: "Mass Gainer 3kg", amount: 14500 },
      { desc: "Creatine 300g", amount: 5800 }
    ],
    totalAmount: 20300,
    paid: 15000,
    due: 5300,
    method: "Card",
    status: "Partially Paid",
    receipts: [
      { id: "R-002", date: "2026-12-22", amount: 15000, method: "Card", note: "First installment — partially paid" }
    ]
  },
  {
    id: 3,
    invoiceNo: "INV-00127",
    customer: "Usman Tariq",
    memberId: "KTX-1027",
    phone: "+92 303 4567890",
    email: "usman.tariq@example.com",
    date: "2026-12-21",
    items: [
      { desc: "Gym Gloves", amount: 3500 },
      { desc: "Wrist Wraps", amount: 1800 }
    ],
    totalAmount: 5300,
    paid: 0,
    due: 5300,
    method: "Cash",
    status: "Unpaid",
    receipts: []
  },
  {
    id: 4,
    invoiceNo: "INV-00128",
    customer: "Ayesha Khan",
    memberId: "KTX-1028",
    phone: "+92 304 5678901",
    email: "ayesha.khan@example.com",
    date: "2026-12-20",
    items: [
      { desc: "Gym T-Shirt", amount: 3200 },
      { desc: "Shorts", amount: 2800 }
    ],
    totalAmount: 6000,
    paid: 6000,
    due: 0,
    method: "Easypaisa",
    status: "Paid",
    receipts: [
      { id: "R-003", date: "2026-12-20", amount: 6000, method: "Easypaisa", note: "Full payment received" }
    ]
  },
  {
    id: 5,
    invoiceNo: "INV-00129",
    customer: "Bilal Ahmed",
    memberId: "KTX-1029",
    phone: "+92 305 6789012",
    email: "bilal.ahmed@example.com",
    date: "2026-12-19",
    items: [
      { desc: "Pre-Workout C4 390g", amount: 7800 },
      { desc: "Protein Bars", amount: 4200 }
    ],
    totalAmount: 12000,
    paid: 8000,
    due: 4000,
    method: "Bank Transfer",
    status: "Partially Paid",
    receipts: [
      { id: "R-004", date: "2026-12-19", amount: 8000, method: "Bank Transfer", note: "First installment" }
    ]
  },
  {
    id: 6,
    invoiceNo: "INV-00130",
    customer: "Zainab Malik",
    memberId: "KTX-1030",
    phone: "+92 306 7890123",
    email: "zainab.malik@example.com",
    date: "2026-12-18",
    items: [{ desc: "Gym Belt Leather", amount: 5500 }],
    totalAmount: 5500,
    paid: 5500,
    due: 0,
    method: "Cash",
    status: "Paid",
    receipts: [
      { id: "R-005", date: "2026-12-18", amount: 5500, method: "Cash", note: "Full payment received" }
    ]
  },
  {
    id: 7,
    invoiceNo: "INV-00131",
    customer: "Hassan Sheikh",
    memberId: "KTX-1031",
    phone: "+92 307 8901234",
    email: "hassan.sheikh@example.com",
    date: "2026-12-17",
    items: [
      { desc: "Skipping Rope", amount: 1600 },
      { desc: "Resistance Bands", amount: 2200 }
    ],
    totalAmount: 3800,
    paid: 0,
    due: 3800,
    method: "Cash",
    status: "Unpaid",
    receipts: []
  },
  {
    id: 8,
    invoiceNo: "INV-00132",
    customer: "Maryam Iqbal",
    memberId: "KTX-1032",
    phone: "+92 308 9012345",
    email: "maryam.iqbal@example.com",
    date: "2026-12-16",
    items: [{ desc: "Gym Socks (Pack of 3)", amount: 1500 }],
    totalAmount: 1500,
    paid: 1500,
    due: 0,
    method: "JazzCash",
    status: "Paid",
    receipts: [
      { id: "R-006", date: "2026-12-16", amount: 1500, method: "JazzCash", note: "Full payment received" }
    ]
  }
];

const emptyForm = {
  invoiceNo: "",
  customer: "",
  memberId: "",
  phone: "",
  email: "",
  date: "",
  itemsText: "",
  totalAmount: "",
  paid: "",
  due: "",
  method: "Cash"
};

const BackButton = ({ onClick, label = "Back to Invoices" }) => (
  <button type="button" className="invoice-back-btn" onClick={onClick}>
    <ArrowLeft size={19} />
    {label}
  </button>
);

const Invoices = () => {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewMode, setViewMode] = useState("grid");

  // screen: ONLY "list" | "add" | "edit" | "invoice"
  // Sab kuch usi invoice page par modals mein hota hai
  const [screen, setScreen] = useState("list");
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Payment modal
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [receiptInvoice, setReceiptInvoice] = useState(null);
  const [receiptAmount, setReceiptAmount] = useState("");
  const [receiptMethod, setReceiptMethod] = useState("Cash");
  const [receiptNote, setReceiptNote] = useState("");

  // Send modal
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [sendInvoice, setSendInvoice] = useState(null);
  const [sendFormat, setSendFormat] = useState("Invoice");

  // Cancel modal
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelInvoiceObj, setCancelInvoiceObj] = useState(null);
  const [cancelReason, setCancelReason] = useState("");

  // Receipt view modal (invoice ke andar hi khulega)
  const [receiptViewModalOpen, setReceiptViewModalOpen] = useState(false);
  const [viewingReceipt, setViewingReceipt] = useState(null);

  // All history modal
  const [historyModalOpen, setHistoryModalOpen] = useState(false);

  const itemsPerPage = viewMode === "grid" ? 6 : 10;

  const getStatusClass = (status) => {
    if (status === "Paid") return "paid";
    if (status === "Partially Paid") return "partial";
    if (status === "Cancelled") return "cancelled";
    return "unpaid";
  };

  const autoStatus = (paid, due) => {
    const p = Number(paid) || 0;
    const d = Number(due) || 0;
    if (p > 0 && d > 0) return "Partially Paid";
    if (d === 0 && p > 0) return "Paid";
    return "Unpaid";
  };

  // ======================================================
  // SUMMARY
  // ======================================================
  const summary = useMemo(() => {
    const totalInvoices = invoices.length;
    const totalAmount = invoices.reduce((s, i) => s + (Number(i.totalAmount) || 0), 0);
    const totalPaid = invoices.reduce((s, i) => s + (Number(i.paid) || 0), 0);
    const totalDue = invoices.reduce((s, i) => s + (Number(i.due) || 0), 0);
    const paidCount = invoices.filter((i) => i.status === "Paid").length;
    const partialCount = invoices.filter((i) => i.status === "Partially Paid").length;
    const unpaidCount = invoices.filter((i) => i.status === "Unpaid").length;
    const totalReceipts = invoices.reduce((s, i) => s + i.receipts.length, 0);
    return { totalInvoices, totalAmount, totalPaid, totalDue, paidCount, partialCount, unpaidCount, totalReceipts };
  }, [invoices]);

  const allReceipts = useMemo(() => {
    const list = [];
    invoices.forEach((inv) => {
      inv.receipts.forEach((r) => {
        list.push({
          ...r,
          invoiceNo: inv.invoiceNo,
          customer: inv.customer,
          memberId: inv.memberId,
          invoiceId: inv.id
        });
      });
    });
    list.sort((a, b) => (b.date > a.date ? 1 : -1));
    return list;
  }, [invoices]);

  // ======================================================
  // FILTERS
  // ======================================================
  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleSummaryClick = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  // ======================================================
  // CRUD
  // ======================================================
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      setInvoices((prev) => prev.filter((i) => i.id !== id));
      if (selectedInvoice?.id === id) {
        setSelectedInvoice(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedInvoice(null);
    const nextNum = invoices.length > 0 ? Math.max(...invoices.map((i) => i.id)) + 1 : 1;
    setFormData({
      ...emptyForm,
      invoiceNo: `INV-${String(100 + nextNum).padStart(5, "0")}`,
      date: new Date().toISOString().split("T")[0]
    });
    setScreen("add");
  };

  const handleEditClick = (invoice) => {
    setSelectedInvoice(invoice);
    setFormData({
      ...invoice,
      itemsText: invoice.items.map((it) => `${it.desc}:${it.amount}`).join(", ")
    });
    setScreen("edit");
  };

  const handleViewClick = (invoice) => {
    setSelectedInvoice(invoice);
    setScreen("invoice");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();

    const items = formData.itemsText
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s)
      .map((s) => {
        const parts = s.split(":");
        return {
          desc: (parts[0] || "").trim(),
          amount: Math.max(0, Number(parts[1]) || 0)
        };
      });

    const totalNum = Math.max(0, Number(formData.totalAmount) || 0);
    const paidNum = Math.max(0, Number(formData.paid) || 0);
    const dueNum = Math.max(0, Number(formData.due) || 0);

    const cleaned = {
      id: selectedInvoice?.id,
      invoiceNo: formData.invoiceNo.trim(),
      customer: formData.customer.trim(),
      memberId: formData.memberId.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      date: formData.date,
      items: items.length > 0 ? items : [{ desc: "Item", amount: 0 }],
      totalAmount: totalNum,
      paid: paidNum,
      due: dueNum,
      method: formData.method,
      status: autoStatus(paidNum, dueNum),
      receipts: selectedInvoice?.receipts || []
    };

    if (screen === "add") {
      const nextId = invoices.length > 0 ? Math.max(...invoices.map((i) => i.id)) + 1 : 1;
      setInvoices((prev) => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
      setScreen("list");
    } else {
      setInvoices((prev) => prev.map((i) => (i.id === cleaned.id ? cleaned : i)));
      setSelectedInvoice(cleaned);
      setScreen("invoice");
    }
  };

  // ======================================================
  // RECEIPT — Receive Payment (modal band → invoice par hi raho)
  // ======================================================
  const openReceiptModal = (invoice) => {
    setReceiptInvoice(invoice);
    setReceiptAmount("");
    setReceiptMethod(invoice.method || "Cash");
    setReceiptNote("");
    setReceiptModalOpen(true);
  };

  const handleReceivePayment = (e) => {
    e.preventDefault();
    if (!receiptInvoice) return;

    const amount = Math.max(0, Number(receiptAmount) || 0);
    if (amount <= 0) {
      alert("Please enter a valid amount greater than 0.");
      return;
    }

    const newPaid = Number(receiptInvoice.paid) + amount;
    const newDue = Math.max(0, receiptInvoice.totalAmount - newPaid);
    const newStatus = autoStatus(newPaid, newDue);

    const existingNums = receiptInvoice.receipts.map((r) => Number(r.id.slice(2)) || 0);
    const nextRecNum = Math.max(100, ...existingNums) + 1;

    const receipt = {
      id: `R-${String(nextRecNum).padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      amount: amount,
      method: receiptMethod,
      note: receiptNote || "Payment received"
    };

    const updated = {
      ...receiptInvoice,
      paid: newPaid,
      due: newDue,
      status: newStatus,
      receipts: [...receiptInvoice.receipts, receipt]
    };

    setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    setSelectedInvoice(updated);
    setReceiptModalOpen(false);

    // ✅ Receipt view modal usi page par open hoga (naya page nahi)
    setViewingReceipt({ receipt, invoice: updated });
    setReceiptViewModalOpen(true);
  };

  // ======================================================
  // CANCEL INVOICE
  // ======================================================
  const openCancelModal = (invoice) => {
    setCancelInvoiceObj(invoice);
    setCancelReason("");
    setCancelModalOpen(true);
  };

  const handleCancelInvoice = (e) => {
    e.preventDefault();
    if (!cancelInvoiceObj) return;

    if (!cancelReason.trim()) {
      alert("Please enter a reason for cancellation.");
      return;
    }

    if (!window.confirm("Are you sure you want to CANCEL this invoice? This action requires authorization.")) {
      return;
    }

    const updated = {
      ...cancelInvoiceObj,
      status: "Cancelled",
      cancellationReason: cancelReason.trim(),
      cancelledAt: new Date().toISOString().split("T")[0]
    };

    setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    setSelectedInvoice(updated);
    setCancelModalOpen(false);
    // Invoice screen par hi raho
  };

  // ======================================================
  // PRINT + DOWNLOAD PDF
  // ======================================================
  const buildInvoiceHTML = (invoice, isReceipt = false, receipt = null) => {
    if (isReceipt && receipt) {
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <title>${receipt.id} - KINETIX</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; font-family: "Segoe UI", Arial, sans-serif; }
            body { padding: 30px; background: #ffffff; color: #1a1a1a; }
            .paper { max-width: 620px; margin: 0 auto; border-top: 4px solid #03ea04; padding: 30px; }
            .header { text-align: center; padding-bottom: 16px; border-bottom: 3px solid #03ea04; margin-bottom: 20px; }
            .header h1 { font-size: 22px; font-weight: 900; letter-spacing: 1px; }
            .header p { font-size: 13px; font-weight: 800; color: #03ea04; letter-spacing: 3px; text-transform: uppercase; margin-top: 4px; }
            .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
            .box { padding: 12px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; }
            .box span { display: block; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 3px; }
            .box strong { font-size: 15px; font-weight: 800; }
            .amount { padding: 20px; background: #f0fdf4; border: 2px solid #16a34a; border-radius: 10px; text-align: center; margin-bottom: 18px; }
            .amount span { display: block; font-size: 12px; font-weight: 700; color: #16a34a; text-transform: uppercase; margin-bottom: 6px; }
            .amount strong { font-size: 32px; font-weight: 900; color: #16a34a; }
            .summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px; }
            .footer { text-align: center; padding-top: 16px; border-top: 2px dashed #e5e7eb; font-size: 13px; color: #4b5563; font-weight: 600; }
          </style>
        </head>
        <body>
          <div class="paper">
            <div class="header"><h1>KINETIX FITNESS CLUB</h1><p>PAYMENT RECEIPT</p></div>
            <div class="meta">
              <div class="box"><span>Receipt No</span><strong>${receipt.id}</strong></div>
              <div class="box"><span>Date</span><strong>${receipt.date}</strong></div>
            </div>
            <div class="box" style="margin-bottom:18px">
              <span>Received From</span><strong>${invoice.customer}</strong>
              <span style="margin-top:6px">Invoice ${invoice.invoiceNo} · Member ${invoice.memberId}</span>
            </div>
            <div class="amount"><span>Amount Received</span><strong>Rs. ${Number(receipt.amount).toLocaleString()}</strong></div>
            <div class="summary">
              <div class="box"><span>Invoice Total</span><strong>Rs. ${Number(invoice.totalAmount).toLocaleString()}</strong></div>
              <div class="box"><span>Total Paid</span><strong style="color:#16a34a">Rs. ${Number(invoice.paid).toLocaleString()}</strong></div>
              <div class="box"><span>Remaining</span><strong style="color:${invoice.due > 0 ? "#dc2626" : "#16a34a"}">Rs. ${Number(invoice.due).toLocaleString()}</strong></div>
            </div>
            <div class="box" style="margin-bottom:18px"><span>Payment Method</span><strong>${receipt.method}</strong></div>
            <div class="footer">Thank you for your payment — <strong>KINETIX FITNESS CLUB</strong></div>
          </div>
        </body>
        </html>
      `;
    }

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${invoice.invoiceNo} - KINETIX</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; font-family: "Segoe UI", Arial, sans-serif; }
          body { padding: 30px; background: #ffffff; color: #1a1a1a; }
          .paper { max-width: 820px; margin: 0 auto; border-top: 4px solid #03ea04; padding: 34px 38px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 20px; border-bottom: 3px solid #03ea04; margin-bottom: 20px; }
          .header h1 { font-size: 24px; font-weight: 900; letter-spacing: 1px; }
          .tagline { font-size: 13px; font-weight: 800; color: #03ea04; letter-spacing: 3px; text-transform: uppercase; margin-top: 4px; }
          .meta { text-align: right; }
          .invno { font-family: "Courier New", monospace; font-size: 16px; font-weight: 800; margin-bottom: 6px; }
          .stamp { display: inline-block; padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 900; letter-spacing: 1.5px; border: 2px solid currentColor; transform: rotate(-2deg); }
          .stamp.paid { color: #16a34a; }
          .stamp.partial { color: #d97706; }
          .stamp.unpaid { color: #dc2626; }
          .stamp.cancelled { color: #6b7280; }
          .section { margin-bottom: 20px; }
          .section h3 { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb; margin-bottom: 10px; }
          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px 20px; }
          .grid span { display: block; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 2px; }
          .grid strong { font-size: 15px; font-weight: 800; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
          th { padding: 12px 8px; text-align: left; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #6b7280; border-bottom: 2px solid #1a1a1a; }
          th.right, td.right { text-align: right; }
          td { padding: 12px 8px; font-size: 14px; border-bottom: 1px solid #e5e7eb; }
          tfoot td { padding: 14px 8px; font-size: 16px; font-weight: 900; border-top: 2px solid #1a1a1a; border-bottom: none; }
          .payment { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 20px; }
          .pbox { padding: 14px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; }
          .pbox span { display: block; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
          .pbox strong { font-size: 18px; font-weight: 900; }
          .green { color: #16a34a; }
          .red { color: #dc2626; }
          .receipts { background: #f0fdf4; padding: 16px; border-radius: 8px; border: 1px solid #bbf7d0; margin-bottom: 18px; }
          .receipts h3 { color: #16a34a; border-bottom-color: #86efac; }
          .ritem { display: flex; justify-content: space-between; padding: 10px 12px; background: #ffffff; border: 1px solid #d1fae5; border-radius: 6px; margin-bottom: 8px; }
          .ritem strong { font-family: "Courier New", monospace; color: #16a34a; }
          .footer { text-align: center; padding-top: 18px; border-top: 2px dashed #e5e7eb; font-size: 13px; color: #4b5563; font-weight: 600; }
          @media print { body { padding: 0; } .paper { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="paper">
          <div class="header">
            <div>
              <h1>KINETIX FITNESS CLUB</h1>
              <p class="tagline">SALES INVOICE</p>
            </div>
            <div class="meta">
              <div class="invno">${invoice.invoiceNo}</div>
              <span class="stamp ${getStatusClass(invoice.status)}">${invoice.status === "Paid" ? "PAID" : invoice.status.toUpperCase()}</span>
            </div>
          </div>

          <div class="section">
            <h3>Customer Details</h3>
            <div class="grid">
              <div><span>Customer</span><strong>${invoice.customer}</strong></div>
              <div><span>Member ID</span><strong>${invoice.memberId}</strong></div>
              <div><span>Date</span><strong>${invoice.date}</strong></div>
              <div><span>Phone</span><strong>${invoice.phone}</strong></div>
            </div>
          </div>

          <table>
            <thead><tr><th>Description</th><th class="right">Amount</th></tr></thead>
            <tbody>
              ${invoice.items.map((it) => `<tr><td>${it.desc}</td><td class="right">Rs. ${Number(it.amount).toLocaleString()}</td></tr>`).join("")}
            </tbody>
            <tfoot><tr><td>Total</td><td class="right">Rs. ${Number(invoice.totalAmount).toLocaleString()}</td></tr></tfoot>
          </table>

          <div class="payment">
            <div class="pbox"><span>Total Paid</span><strong class="green">Rs. ${Number(invoice.paid).toLocaleString()}</strong></div>
            <div class="pbox"><span>Payment Method</span><strong>${invoice.method}</strong></div>
            <div class="pbox"><span>Balance Due</span><strong class="${invoice.due > 0 ? "red" : "green"}">Rs. ${Number(invoice.due).toLocaleString()}</strong></div>
          </div>

          ${invoice.status === "Cancelled" ? `<div class="section"><h3 style="color:#dc2626">Invoice Cancelled</h3><p>Reason: ${invoice.cancellationReason || "N/A"}</p></div>` : ""}

          <div class="receipts">
            <h3>Payment History (${invoice.receipts.length} receipt${invoice.receipts.length !== 1 ? "s" : ""})</h3>
            ${invoice.receipts.length === 0
              ? `<p style="color:#6b7280;font-style:italic;font-size:13px">No payments received yet.</p>`
              : invoice.receipts.map((r) => `
                <div class="ritem">
                  <div>
                    <strong>${r.id}</strong>
                    <div style="font-size:12px;color:#4b5563">${r.date} · ${r.note}</div>
                  </div>
                  <div style="text-align:right">
                    <strong>Rs. ${Number(r.amount).toLocaleString()}</strong>
                    <div style="font-size:11px;color:#6b7280">${r.method}</div>
                  </div>
                </div>
              `).join("")}
          </div>

          <div class="footer">Thank you for choosing <strong>KINETIX FITNESS CLUB</strong>!</div>
        </div>
      </body>
      </html>
    `;
  };

  const openInPrintWindow = (html, title = "KINETIX Invoice") => {
    const printWindow = window.open("", "_blank", "width=900,height=650");
    if (!printWindow) {
      alert("Please allow popups to print/download.");
      return;
    }
    printWindow.document.write(html);
    printWindow.document.title = title;
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.onafterprint = () => printWindow.close();
    }, 350);
  };

  const handlePrint = (invoice) => {
    openInPrintWindow(buildInvoiceHTML(invoice, false), `${invoice.invoiceNo} - KINETIX`);
  };

  const handleDownloadPDF = (invoice) => {
    openInPrintWindow(buildInvoiceHTML(invoice, false), `${invoice.invoiceNo} - KINETIX`);
  };

  const handlePrintReceipt = (invoice, receipt) => {
    openInPrintWindow(buildInvoiceHTML(invoice, true, receipt), `${receipt.id} - KINETIX`);
  };

  // ======================================================
  // SEND INVOICE (modal usi page par)
  // ======================================================
  const handleSend = (invoice, format = "Invoice") => {
    setSendInvoice(invoice);
    setSendFormat(format);
    setSendModalOpen(true);
  };

  const handleSendVia = (method) => {
    if (!sendInvoice) return;

    const text = `KINETIX FITNESS CLUB - ${sendFormat} ${sendInvoice.invoiceNo}
Customer: ${sendInvoice.customer}
Member ID: ${sendInvoice.memberId}
Date: ${sendInvoice.date}
Total: PKR ${Number(sendInvoice.totalAmount).toLocaleString()}
Paid: PKR ${Number(sendInvoice.paid).toLocaleString()}
Due: PKR ${Number(sendInvoice.due).toLocaleString()}
Status: ${sendInvoice.status}`;

    if (method === "whatsapp") {
      const phone = sendInvoice.phone.replace(/[^0-9]/g, "");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
    } else if (method === "sms") {
      const phone = sendInvoice.phone.replace(/[^0-9]/g, "");
      window.open(`sms:${phone}?body=${encodeURIComponent(text)}`, "_blank");
    } else if (method === "email") {
      window.open(`mailto:${sendInvoice.email}?subject=KINETIX ${sendFormat} ${sendInvoice.invoiceNo}&body=${encodeURIComponent(text)}`, "_blank");
    } else if (method === "copy") {
      navigator.clipboard.writeText(text);
      alert(`${sendFormat} details copied to clipboard!`);
    } else if (method === "print") {
      handlePrint(sendInvoice);
    }

    setSendModalOpen(false);
  };

  // ======================================================
  // FILTERED
  // ======================================================
  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return invoices.filter((i) => {
      const matchesStatus = statusFilter === "All" || i.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        i.invoiceNo.toLowerCase().includes(q) ||
        i.customer.toLowerCase().includes(q) ||
        i.phone.toLowerCase().includes(q) ||
        i.memberId.toLowerCase().includes(q)
      );
    });
  }, [invoices, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredInvoices.slice(indexOfFirstItem, indexOfLastItem);

  const hasActiveFilters = searchQuery.trim() !== "" || statusFilter !== "All";

  // ======================================================
  // ADD / EDIT SCREEN
  // ======================================================
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div className="invoice-page" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <BackButton onClick={() => setScreen(selectedInvoice ? "invoice" : "list")} />

        <div className="invoice-page-header invoice-page-header-single">
          <div>
            <h1>{screen === "add" ? "Add New Invoice" : "Edit Invoice"}</h1>
            <p>
              {screen === "add"
                ? "Create a new customer invoice in KINETIX."
                : "Update the selected invoice's information."}
            </p>
          </div>
        </div>

        <div className="invoice-form-card">
          <form onSubmit={handleSaveForm} className="invoice-form">
            <div className="invoice-form-section">
              <FileSpreadsheet size={19} />
              Invoice Information
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Invoice No</label>
                <input
                  required
                  type="text"
                  value={formData.invoiceNo}
                  onChange={(e) => setFormData({ ...formData, invoiceNo: e.target.value })}
                  placeholder="e.g. INV-00125"
                />
              </div>

              <div className="invoice-form-group">
                <label>Date</label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Customer Name</label>
                <input
                  required
                  type="text"
                  value={formData.customer}
                  onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                  placeholder="e.g. Ali Ahmed"
                />
              </div>

              <div className="invoice-form-group">
                <label>Member ID</label>
                <input
                  required
                  type="text"
                  value={formData.memberId}
                  onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                  placeholder="e.g. KTX-1025"
                />
              </div>
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Phone</label>
                <input
                  required
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+92 300 1234567"
                />
              </div>

              <div className="invoice-form-group">
                <label>Email</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="customer@example.com"
                />
              </div>
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group invoice-form-group-full">
                <label>Items (format: Description:Amount, Description:Amount)</label>
                <input
                  required
                  type="text"
                  value={formData.itemsText}
                  onChange={(e) => setFormData({ ...formData, itemsText: e.target.value })}
                  placeholder="e.g. Premium Membership:3500, Shaker Bottle:800"
                />
              </div>
            </div>

            <div className="invoice-form-section">
              <DollarSign size={19} />
              Payment Details
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Total Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.totalAmount}
                  onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div className="invoice-form-group">
                <label>Paid Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.paid}
                  onChange={(e) => setFormData({ ...formData, paid: e.target.value })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Due Amount (PKR)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={formData.due}
                  onChange={(e) => setFormData({ ...formData, due: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div className="invoice-form-group">
                <label>Payment Method</label>
                <select
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="invoice-form-row">
              <div className="invoice-form-group">
                <label>Status (auto)</label>
                <input type="text" value={autoStatus(formData.paid, formData.due)} readOnly />
              </div>
            </div>

            <div className="invoice-form-actions">
              <button type="button" className="invoice-btn-cancel" onClick={() => setScreen(selectedInvoice ? "invoice" : "list")}>
                Cancel
              </button>
              <button type="submit" className="invoice-btn-primary">
                <Save size={18} />
                {screen === "add" ? "Save Invoice" : "Update Invoice"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  }

  // ======================================================
  // OFFICIAL INVOICE VIEW — sab modals yahan hi open honge
  // ======================================================
  if (screen === "invoice" && selectedInvoice) {
    const inv = selectedInvoice;
    const isCancelled = inv.status === "Cancelled";

    return (
      <motion.div className="invoice-page" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <BackButton onClick={() => setScreen("list")} />

        <div className="invoice-action-bar">
          <button type="button" className="invoice-action-chip print" onClick={() => handlePrint(inv)}>
            <Printer size={16} /> Print Invoice
          </button>
          <button type="button" className="invoice-action-chip download" onClick={() => handleDownloadPDF(inv)}>
            <Download size={16} /> Download PDF
          </button>
          <button type="button" className="invoice-action-chip send" onClick={() => handleSend(inv, "Invoice")}>
            <Send size={16} /> Send Invoice
          </button>
          <button
            type="button"
            className="invoice-action-chip receipt"
            onClick={() => openReceiptModal(inv)}
            disabled={isCancelled}
          >
            <Banknote size={16} /> Receive Payment
          </button>
          <button
            type="button"
            className="invoice-action-chip edit"
            onClick={() => handleEditClick(inv)}
            disabled={isCancelled}
          >
            <Pencil size={16} /> Edit
          </button>
          <button
            type="button"
            className="invoice-action-chip history"
            onClick={() => setHistoryModalOpen(true)}
          >
            <History size={16} /> All History
          </button>
          <button
            type="button"
            className="invoice-action-chip cancel"
            onClick={() => openCancelModal(inv)}
            disabled={isCancelled}
          >
            <Ban size={16} /> {isCancelled ? "Cancelled" : "Cancel Invoice"}
          </button>
        </div>

        <div className="invoice-paper">
          <div className="invoice-paper-header">
            <div>
              <h1 className="invoice-club-name">KINETIX FITNESS CLUB</h1>
              <p className="invoice-club-tagline">SALES INVOICE</p>
            </div>
            <div className="invoice-paper-meta">
              <div className="invoice-inv-no">{inv.invoiceNo}</div>
              <span className={`invoice-stamp ${getStatusClass(inv.status)}`}>
                {inv.status === "Paid" && <CheckCircle2 size={14} />}
                {inv.status === "Partially Paid" && <Clock size={14} />}
                {inv.status === "Unpaid" && <AlertCircle size={14} />}
                {inv.status === "Cancelled" && <XCircle size={14} />}
                {inv.status === "Paid" ? "PAID" : inv.status.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="invoice-paper-section">
            <h3>Customer Details</h3>
            <div className="invoice-customer-grid">
              <div><span>Customer</span><strong>{inv.customer}</strong></div>
              <div><span>Member ID</span><strong>{inv.memberId}</strong></div>
              <div><span>Date</span><strong>{inv.date}</strong></div>
              <div><span>Phone</span><strong>{inv.phone}</strong></div>
            </div>
          </div>

          <table className="invoice-paper-table">
            <thead>
              <tr><th>Description</th><th className="right">Amount</th></tr>
            </thead>
            <tbody>
              {inv.items.map((item, i) => (
                <tr key={i}>
                  <td>{item.desc}</td>
                  <td className="right">Rs. {Number(item.amount).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>Total</td>
                <td className="right">Rs. {Number(inv.totalAmount).toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>

          <div className="invoice-paper-payment">
            <div className="invoice-payment-box">
              <span>Total Paid</span>
              <strong className="green">Rs. {Number(inv.paid).toLocaleString()}</strong>
            </div>
            <div className="invoice-payment-box">
              <span>Payment Method</span>
              <strong><CreditCard size={16} /> {inv.method}</strong>
            </div>
            <div className="invoice-payment-box">
              <span>Balance Due</span>
              <strong className={inv.due > 0 ? "red" : "green"}>
                Rs. {Number(inv.due).toLocaleString()}
              </strong>
            </div>
          </div>

          {isCancelled && (
            <div className="invoice-cancelled-note">
              <Ban size={18} />
              <div>
                <strong>Invoice Cancelled</strong>
                <p>Reason: {inv.cancellationReason || "No reason provided"}</p>
              </div>
            </div>
          )}

          {/* PAYMENT HISTORY */}
          <div className="invoice-paper-section invoice-paper-receipts">
            <h3>
              <History size={16} /> Payment History ({inv.receipts.length} receipt{inv.receipts.length !== 1 ? "s" : ""})
            </h3>
            {inv.receipts.length === 0 ? (
              <div className="invoice-receipt-empty">
                <Receipt size={20} />
                <span>No payments received yet.</span>
              </div>
            ) : (
              <div className="invoice-receipt-list">
                {inv.receipts.map((r) => (
                  <div key={r.id} className="invoice-receipt-item">
                    <div className="invoice-receipt-item-left">
                      <strong>{r.id}</strong>
                      <span>{r.date}</span>
                      <span className="invoice-receipt-note">{r.note}</span>
                    </div>
                    <div className="invoice-receipt-item-right">
                      <strong className="green">Rs. {Number(r.amount).toLocaleString()}</strong>
                      <span>{r.method}</span>
                    </div>
                    <button
                      type="button"
                      className="invoice-receipt-view-btn"
                      onClick={() => {
                        setViewingReceipt({ receipt: r, invoice: inv });
                        setReceiptViewModalOpen(true);
                      }}
                      title="View Receipt"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="invoice-paper-footer">
            Thank you for choosing <strong>KINETIX FITNESS CLUB</strong>!
          </div>
        </div>

        {/* ============ MODALS — sab USI PAGE par ============ */}

        {/* RECEIPT VIEW MODAL */}
        {receiptViewModalOpen && viewingReceipt && (
          <div className="invoice-modal-backdrop" onClick={() => setReceiptViewModalOpen(false)}>
            <div className="invoice-modal invoice-modal-receipt" onClick={(e) => e.stopPropagation()}>
              <div className="invoice-modal-header">
                <h2><Receipt size={20} /> Payment Receipt</h2>
                <button
                  type="button"
                  className="invoice-modal-close"
                  onClick={() => setReceiptViewModalOpen(false)}
                >✕</button>
              </div>

              <div className="invoice-modal-body">
                <div className="receipt-modal-paper">
                  <div className="receipt-header">
                    <h1>KINETIX FITNESS CLUB</h1>
                    <p>PAYMENT RECEIPT</p>
                  </div>

                  <div className="receipt-meta">
                    <div><span>Receipt No</span><strong>{viewingReceipt.receipt.id}</strong></div>
                    <div><span>Date</span><strong>{viewingReceipt.receipt.date}</strong></div>
                  </div>

                  <div className="receipt-customer">
                    <span>Received From</span>
                    <strong>{viewingReceipt.invoice.customer}</strong>
                    <span style={{ marginTop: 4 }}>
                      Invoice {viewingReceipt.invoice.invoiceNo} · Member {viewingReceipt.invoice.memberId}
                    </span>
                  </div>

                  <div className="receipt-amount">
                    <span>Amount Received</span>
                    <strong>Rs. {Number(viewingReceipt.receipt.amount).toLocaleString()}</strong>
                  </div>

                  <div className="receipt-summary">
                    <div>
                      <span>Invoice Total</span>
                      <strong>Rs. {Number(viewingReceipt.invoice.totalAmount).toLocaleString()}</strong>
                    </div>
                    <div>
                      <span>Total Paid</span>
                      <strong className="green">Rs. {Number(viewingReceipt.invoice.paid).toLocaleString()}</strong>
                    </div>
                    <div>
                      <span>Remaining</span>
                      <strong className={viewingReceipt.invoice.due > 0 ? "red" : "green"}>
                        Rs. {Number(viewingReceipt.invoice.due).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="receipt-method">
                    <span>Payment Method</span>
                    <strong><CreditCard size={16} /> {viewingReceipt.receipt.method}</strong>
                  </div>
                </div>

                <div className="invoice-modal-actions">
                  <button
                    type="button"
                    className="invoice-action-chip print"
                    onClick={() => handlePrintReceipt(viewingReceipt.invoice, viewingReceipt.receipt)}
                  >
                    <Printer size={16} /> Print
                  </button>
                  <button
                    type="button"
                    className="invoice-action-chip download"
                    onClick={() => handlePrintReceipt(viewingReceipt.invoice, viewingReceipt.receipt)}
                  >
                    <Download size={16} /> Download PDF
                  </button>
                  <button
                    type="button"
                    className="invoice-action-chip send"
                    onClick={() => handleSend(viewingReceipt.invoice, "Receipt")}
                  >
                    <Send size={16} /> Send
                  </button>
                  <button
                    type="button"
                    className="invoice-btn-cancel"
                    onClick={() => setReceiptViewModalOpen(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ALL HISTORY MODAL */}
        {historyModalOpen && (
          <div className="invoice-modal-backdrop" onClick={() => setHistoryModalOpen(false)}>
            <div className="invoice-modal invoice-modal-history" onClick={(e) => e.stopPropagation()}>
              <div className="invoice-modal-header">
                <h2><History size={20} /> All Receipts History</h2>
                <button
                  type="button"
                  className="invoice-modal-close"
                  onClick={() => setHistoryModalOpen(false)}
                >✕</button>
              </div>

              <div className="invoice-modal-body">
                {allReceipts.length === 0 ? (
                  <div className="invoice-empty">
                    <History size={48} />
                    <h3>No receipts yet</h3>
                    <p>Receipts will appear here when payments are received.</p>
                  </div>
                ) : (
                  <div className="invoice-rows-wrapper">
                    <table className="invoice-rows-table">
                      <thead>
                        <tr>
                          <th>Sr No</th>
                          <th>Receipt ID</th>
                          <th>Date</th>
                          <th>Invoice No</th>
                          <th>Customer</th>
                          <th>Amount</th>
                          <th>Method</th>
                          <th>Note</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allReceipts.map((r, index) => (
                          <tr key={`${r.invoiceId}-${r.id}`}>
                            <td>{index + 1}</td>
                            <td className="invoice-row-no">{r.id}</td>
                            <td className="invoice-row-date">{r.date}</td>
                            <td className="invoice-row-no">{r.invoiceNo}</td>
                            <td className="invoice-row-customer">{r.customer}</td>
                            <td className="invoice-row-paid">PKR {Number(r.amount).toLocaleString()}</td>
                            <td>{r.method}</td>
                            <td className="invoice-row-date">{r.note}</td>
                            <td>
                              <button
                                type="button"
                                className="invoice-action-btn view btn-3d-icon"
                                title="View Receipt"
                                onClick={() => {
                                  const inv = invoices.find((i) => i.id === r.invoiceId);
                                  if (inv) {
                                    setViewingReceipt({ receipt: r, invoice: inv });
                                    setHistoryModalOpen(false);
                                    setReceiptViewModalOpen(true);
                                  }
                                }}
                              >
                                <Eye size={15} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* RECEIPT — Receive Payment MODAL */}
        {receiptModalOpen && receiptInvoice && (
          <div className="invoice-modal-backdrop" onClick={() => setReceiptModalOpen(false)}>
            <div className="invoice-modal" onClick={(e) => e.stopPropagation()}>
              <div className="invoice-modal-header">
                <h2><Banknote size={20} /> Receive Payment</h2>
                <button
                  type="button"
                  className="invoice-modal-close"
                  onClick={() => setReceiptModalOpen(false)}
                >✕</button>
              </div>

              <div className="invoice-modal-body">
                <div className="invoice-modal-info">
                  <p><strong>Invoice:</strong> {receiptInvoice.invoiceNo}</p>
                  <p><strong>Customer:</strong> {receiptInvoice.customer}</p>
                  <p><strong>Total:</strong> PKR {Number(receiptInvoice.totalAmount).toLocaleString()}</p>
                  <p><strong>Already Paid:</strong> PKR {Number(receiptInvoice.paid).toLocaleString()}</p>
                  <p className="due"><strong>Remaining Due:</strong> PKR {Number(receiptInvoice.due).toLocaleString()}</p>
                </div>

                <form onSubmit={handleReceivePayment}>
                  <div className="invoice-form-group">
                    <label>Amount Received (PKR)</label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={receiptAmount}
                      onChange={(e) => setReceiptAmount(e.target.value)}
                      placeholder="e.g. 3000"
                    />
                  </div>

                  <div className="invoice-form-group">
                    <label>Payment Method</label>
                    <select
                      value={receiptMethod}
                      onChange={(e) => setReceiptMethod(e.target.value)}
                    >
                      {PAYMENT_METHODS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div className="invoice-form-group">
                    <label>Note (optional)</label>
                    <input
                      type="text"
                      value={receiptNote}
                      onChange={(e) => setReceiptNote(e.target.value)}
                      placeholder="e.g. First installment"
                    />
                  </div>

                  <div className="invoice-modal-actions">
                    <button
                      type="button"
                      className="invoice-btn-cancel"
                      onClick={() => setReceiptModalOpen(false)}
                    >Cancel</button>
                    <button type="submit" className="invoice-btn-primary">
                      <Receipt size={18} /> Generate Receipt
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* SEND MODAL */}
        {sendModalOpen && sendInvoice && (
          <div className="invoice-modal-backdrop" onClick={() => setSendModalOpen(false)}>
            <div className="invoice-modal" onClick={(e) => e.stopPropagation()}>
              <div className="invoice-modal-header">
                <h2><Send size={20} /> Send {sendFormat}</h2>
                <button
                  type="button"
                  className="invoice-modal-close"
                  onClick={() => setSendModalOpen(false)}
                >✕</button>
              </div>

              <div className="invoice-modal-body">
                <p className="invoice-modal-desc">
                  Send <strong>{sendInvoice.invoiceNo}</strong> to <strong>{sendInvoice.customer}</strong> via:
                </p>

                <div className="invoice-send-options">
                  <button type="button" className="invoice-send-btn whatsapp" onClick={() => handleSendVia("whatsapp")}>
                    <MessageCircle size={18} /> WhatsApp
                  </button>
                  <button type="button" className="invoice-send-btn email" onClick={() => handleSendVia("email")}>
                    <Mail size={18} /> Email
                  </button>
                  <button type="button" className="invoice-send-btn sms" onClick={() => handleSendVia("sms")}>
                    <Send size={18} /> SMS
                  </button>
                  <button type="button" className="invoice-send-btn copy" onClick={() => handleSendVia("copy")}>
                    <Copy size={18} /> Copy Text
                  </button>
                  <button type="button" className="invoice-send-btn print" onClick={() => handleSendVia("print")}>
                    <Printer size={18} /> Print
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CANCEL MODAL */}
        {cancelModalOpen && cancelInvoiceObj && (
          <div className="invoice-modal-backdrop" onClick={() => setCancelModalOpen(false)}>
            <div className="invoice-modal" onClick={(e) => e.stopPropagation()}>
              <div className="invoice-modal-header">
                <h2><Ban size={20} /> Cancel Invoice</h2>
                <button
                  type="button"
                  className="invoice-modal-close"
                  onClick={() => setCancelModalOpen(false)}
                >✕</button>
              </div>

              <div className="invoice-modal-body">
                <div className="invoice-modal-warning">
                  <AlertCircle size={20} />
                  <div>
                    <strong>Authorization Required</strong>
                    <p>Cancelling an invoice is permanent. Please provide a reason for cancellation.</p>
                  </div>
                </div>

                <form onSubmit={handleCancelInvoice}>
                  <div className="invoice-form-group">
                    <label>Reason for Cancellation *</label>
                    <textarea
                      required
                      rows={3}
                      value={cancelReason}
                      onChange={(e) => setCancelReason(e.target.value)}
                      placeholder="e.g. Customer request, duplicate entry, wrong items..."
                    />
                  </div>

                  <div className="invoice-modal-actions">
                    <button
                      type="button"
                      className="invoice-btn-cancel"
                      onClick={() => setCancelModalOpen(false)}
                    >Keep Invoice</button>
                    <button type="submit" className="invoice-btn-danger">
                      <Ban size={18} /> Cancel Invoice
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  // ======================================================
  // LIST SCREEN
  // ======================================================
  return (
    <motion.div className="invoice-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
      <div className="invoice-page-header">
        <div>
          <h1>All Invoices</h1>
          <p>Official sales invoices — supplements, memberships, clothing & accessories.</p>
        </div>

        <div className="invoice-header-actions">
          <div className="invoice-view-toggle">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => { setViewMode("grid"); setCurrentPage(1); }}
            >
              <LayoutGrid size={18} /> <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "rows" ? "active" : ""}`}
              onClick={() => { setViewMode("rows"); setCurrentPage(1); }}
            >
              <List size={18} /> <span>Rows</span>
            </button>
          </div>

          <button
            type="button"
            className="invoice-btn-history"
            onClick={() => setHistoryModalOpen(true)}
            title="All receipts history"
          >
            <History size={18} /> History
          </button>

          <button type="button" className="invoice-btn-add" onClick={handleAddClick}>
            <Plus size={19} /> Add New Invoice
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="invoice-summary">
        <button
          type="button"
          className={`invoice-summary-card ${statusFilter === "All" ? "active" : ""}`}
          onClick={() => handleSummaryClick("All")}
        >
          <div className="invoice-summary-icon blue"><FileSpreadsheet size={22} /></div>
          <div className="invoice-summary-body">
            <span>Total Invoices</span>
            <strong>{summary.totalInvoices}</strong>
            <small>Click to view all</small>
          </div>
        </button>

        <button
          type="button"
          className={`invoice-summary-card ${statusFilter === "Paid" ? "active" : ""}`}
          onClick={() => handleSummaryClick("Paid")}
        >
          <div className="invoice-summary-icon green"><CheckCircle2 size={22} /></div>
          <div className="invoice-summary-body">
            <span>Paid</span>
            <strong>{summary.paidCount}</strong>
            <small>Click to view paid</small>
          </div>
        </button>

        <button
          type="button"
          className={`invoice-summary-card ${statusFilter === "Partially Paid" ? "active" : ""}`}
          onClick={() => handleSummaryClick("Partially Paid")}
        >
          <div className="invoice-summary-icon orange"><Clock size={22} /></div>
          <div className="invoice-summary-body">
            <span>Partially Paid</span>
            <strong>{summary.partialCount}</strong>
            <small>Click to view partial</small>
          </div>
        </button>

        <button
          type="button"
          className={`invoice-summary-card ${statusFilter === "Unpaid" ? "active" : ""}`}
          onClick={() => handleSummaryClick("Unpaid")}
        >
          <div className="invoice-summary-icon red"><AlertCircle size={22} /></div>
          <div className="invoice-summary-body">
            <span>Unpaid</span>
            <strong>{summary.unpaidCount}</strong>
            <small>Click to view unpaid</small>
          </div>
        </button>
      </div>

      {/* AMOUNT STRIP */}
      <div className="invoice-amount-strip">
        <div className="invoice-amount-strip-item">
          <span>Total Amount</span>
          <strong>PKR {summary.totalAmount.toLocaleString()}</strong>
        </div>
        <div className="invoice-amount-strip-item green">
          <span>Total Paid</span>
          <strong>PKR {summary.totalPaid.toLocaleString()}</strong>
        </div>
        <div className="invoice-amount-strip-item red">
          <span>Total Due</span>
          <strong>PKR {summary.totalDue.toLocaleString()}</strong>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="invoice-toolbar">
        <div className="invoice-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by invoice no, customer, phone or member ID..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="invoice-filters">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
          >
            <option value="All">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {hasActiveFilters && (
            <button type="button" className="invoice-btn-reset" onClick={handleResetFilters}>
              <RotateCcw size={15} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* INVOICES */}
      {currentItems.length === 0 ? (
        <div className="invoice-empty">
          <FileSpreadsheet size={48} />
          <h3>No invoices found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="invoice-grid">
          <AnimatePresence>
            {currentItems.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                className="invoice-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <div className="invoice-card-header">
                  <div className="invoice-card-icon"><FileSpreadsheet size={22} /></div>
                  <div className="invoice-card-header-info">
                    <span className="invoice-card-no">{invoice.invoiceNo}</span>
                    <span className="invoice-card-date">
                      <CalendarDays size={12} /> {invoice.date}
                    </span>
                  </div>
                  <span className={`invoice-status ${getStatusClass(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </div>

                <div className="invoice-card-body">
                  <h3 className="invoice-card-customer">
                    <User size={15} /> {invoice.customer}
                  </h3>
                  <p className="invoice-card-phone">
                    {invoice.memberId} · {invoice.phone}
                  </p>

                  <div className="invoice-card-items">
                    <Package size={13} />
                    <span>{invoice.items.map((it) => it.desc).join(", ")}</span>
                  </div>

                  <div className="invoice-card-amounts">
                    <div className="invoice-card-amount-row">
                      <span>Total</span>
                      <strong>PKR {Number(invoice.totalAmount).toLocaleString()}</strong>
                    </div>
                    <div className="invoice-card-amount-row">
                      <span>Paid</span>
                      <strong className="text-green">PKR {Number(invoice.paid).toLocaleString()}</strong>
                    </div>
                    <div className="invoice-card-amount-row">
                      <span>Due</span>
                      <strong className={Number(invoice.due) > 0 ? "text-red" : "text-green"}>
                        PKR {Number(invoice.due).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="invoice-card-method">
                    <CreditCard size={13} /> {invoice.method} · {invoice.receipts.length} receipt
                    {invoice.receipts.length !== 1 && "s"}
                  </div>

                  <div className="invoice-card-actions">
                    <button
                      type="button"
                      className="invoice-action-btn view btn-3d-icon"
                      onClick={() => handleViewClick(invoice)}
                      title="View Invoice"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="invoice-action-btn edit btn-3d-icon"
                      onClick={() => handleEditClick(invoice)}
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="invoice-action-btn delete btn-3d-icon"
                      onClick={() => handleDelete(invoice.id)}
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
        <div className="invoice-rows-wrapper">
          <table className="invoice-rows-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Invoice No</th>
                <th>Customer</th>
                <th>Member ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Due</th>
                <th>Receipts</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {currentItems.map((invoice, index) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                  >
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td className="invoice-row-no">{invoice.invoiceNo}</td>
                    <td className="invoice-row-customer">{invoice.customer}</td>
                    <td className="invoice-row-member">{invoice.memberId}</td>
                    <td className="invoice-row-date">{invoice.date}</td>
                    <td className="invoice-row-total">
                      PKR {Number(invoice.totalAmount).toLocaleString()}
                    </td>
                    <td className="invoice-row-paid">
                      PKR {Number(invoice.paid).toLocaleString()}
                    </td>
                    <td className={Number(invoice.due) > 0 ? "invoice-row-due" : "invoice-row-paid"}>
                      PKR {Number(invoice.due).toLocaleString()}
                    </td>
                    <td>
                      <span className="invoice-row-receipts">
                        <Receipt size={13} /> {invoice.receipts.length}
                      </span>
                    </td>
                    <td>
                      <span className={`invoice-status-inline ${getStatusClass(invoice.status)}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td>
                      <div className="invoice-rows-actions">
                        <button
                          type="button"
                          className="invoice-action-btn view btn-3d-icon"
                          onClick={() => handleViewClick(invoice)}
                          title="View Invoice"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="invoice-action-btn edit btn-3d-icon"
                          onClick={() => handleEditClick(invoice)}
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="invoice-action-btn delete btn-3d-icon"
                          onClick={() => handleDelete(invoice.id)}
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
      {filteredInvoices.length > 0 && (
        <div className="invoice-pagination">
          <span>
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>{Math.min(indexOfLastItem, filteredInvoices.length)}</strong>{" "}
            of <strong>{filteredInvoices.length}</strong> invoices
          </span>
          <div className="invoice-pagination-controls">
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

      {/* HISTORY MODAL (from list screen) */}
      {historyModalOpen && (
        <div className="invoice-modal-backdrop" onClick={() => setHistoryModalOpen(false)}>
          <div className="invoice-modal invoice-modal-history" onClick={(e) => e.stopPropagation()}>
            <div className="invoice-modal-header">
              <h2><History size={20} /> All Receipts History</h2>
              <button
                type="button"
                className="invoice-modal-close"
                onClick={() => setHistoryModalOpen(false)}
              >✕</button>
            </div>

            <div className="invoice-modal-body">
              {allReceipts.length === 0 ? (
                <div className="invoice-empty">
                  <History size={48} />
                  <h3>No receipts yet</h3>
                  <p>Receipts will appear here when payments are received.</p>
                </div>
              ) : (
                <div className="invoice-rows-wrapper">
                  <table className="invoice-rows-table">
                    <thead>
                      <tr>
                        <th>Sr No</th>
                        <th>Receipt ID</th>
                        <th>Date</th>
                        <th>Invoice No</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Note</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allReceipts.map((r, index) => (
                        <tr key={`${r.invoiceId}-${r.id}`}>
                          <td>{index + 1}</td>
                          <td className="invoice-row-no">{r.id}</td>
                          <td className="invoice-row-date">{r.date}</td>
                          <td className="invoice-row-no">{r.invoiceNo}</td>
                          <td className="invoice-row-customer">{r.customer}</td>
                          <td className="invoice-row-paid">PKR {Number(r.amount).toLocaleString()}</td>
                          <td>{r.method}</td>
                          <td className="invoice-row-date">{r.note}</td>
                          <td>
                            <button
                              type="button"
                              className="invoice-action-btn view btn-3d-icon"
                              title="View Receipt"
                              onClick={() => {
                                const inv = invoices.find((i) => i.id === r.invoiceId);
                                if (inv) {
                                  setViewingReceipt({ receipt: r, invoice: inv });
                                  setHistoryModalOpen(false);
                                  setReceiptViewModalOpen(true);
                                }
                              }}
                            >
                              <Eye size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RECEIPT VIEW MODAL (from history) */}
      {receiptViewModalOpen && viewingReceipt && (
        <div className="invoice-modal-backdrop" onClick={() => setReceiptViewModalOpen(false)}>
          <div className="invoice-modal invoice-modal-receipt" onClick={(e) => e.stopPropagation()}>
            <div className="invoice-modal-header">
              <h2><Receipt size={20} /> Payment Receipt</h2>
              <button
                type="button"
                className="invoice-modal-close"
                onClick={() => setReceiptViewModalOpen(false)}
              >✕</button>
            </div>

            <div className="invoice-modal-body">
              <div className="receipt-modal-paper">
                <div className="receipt-header">
                  <h1>KINETIX FITNESS CLUB</h1>
                  <p>PAYMENT RECEIPT</p>
                </div>

                <div className="receipt-meta">
                  <div><span>Receipt No</span><strong>{viewingReceipt.receipt.id}</strong></div>
                  <div><span>Date</span><strong>{viewingReceipt.receipt.date}</strong></div>
                </div>

                <div className="receipt-customer">
                  <span>Received From</span>
                  <strong>{viewingReceipt.invoice.customer}</strong>
                  <span style={{ marginTop: 4 }}>
                    Invoice {viewingReceipt.invoice.invoiceNo} · Member {viewingReceipt.invoice.memberId}
                  </span>
                </div>

                <div className="receipt-amount">
                  <span>Amount Received</span>
                  <strong>Rs. {Number(viewingReceipt.receipt.amount).toLocaleString()}</strong>
                </div>

                <div className="receipt-summary">
                  <div>
                    <span>Invoice Total</span>
                    <strong>Rs. {Number(viewingReceipt.invoice.totalAmount).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span>Total Paid</span>
                    <strong className="green">Rs. {Number(viewingReceipt.invoice.paid).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span>Remaining</span>
                    <strong className={viewingReceipt.invoice.due > 0 ? "red" : "green"}>
                      Rs. {Number(viewingReceipt.invoice.due).toLocaleString()}
                    </strong>
                  </div>
                </div>

                <div className="receipt-method">
                  <span>Payment Method</span>
                  <strong><CreditCard size={16} /> {viewingReceipt.receipt.method}</strong>
                </div>
              </div>

              <div className="invoice-modal-actions">
                <button
                  type="button"
                  className="invoice-action-chip print"
                  onClick={() => handlePrintReceipt(viewingReceipt.invoice, viewingReceipt.receipt)}
                >
                  <Printer size={16} /> Print
                </button>
                <button
                  type="button"
                  className="invoice-action-chip download"
                  onClick={() => handlePrintReceipt(viewingReceipt.invoice, viewingReceipt.receipt)}
                >
                  <Download size={16} /> Download PDF
                </button>
                <button
                  type="button"
                  className="invoice-action-chip send"
                  onClick={() => handleSend(viewingReceipt.invoice, "Receipt")}
                >
                  <Send size={16} /> Send
                </button>
                <button
                  type="button"
                  className="invoice-btn-cancel"
                  onClick={() => setReceiptViewModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Invoices;