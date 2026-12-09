import React, { useEffect, useMemo, useState } from "react";
import {
  LockKeyhole, LockKeyholeOpen, Users, Wrench, Plus, Search,
  CalendarDays, Clock, UserRound, Phone, Hash, Eye, Trash2,
  RefreshCw, Unlock, X, CheckCircle2, AlertCircle, History,
  ArrowUpRight, ArrowLeft
} from "lucide-react";
import "./LockerManagement.css";

const STORAGE_KEY = "kinetix_locker_management";

const getToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const addDays = (date, days) => {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + Number(days));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const formatDate = (date) =>
  date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  }) : "—";

const getDuration = (start, end) => {
  if (!start || !end) return 0;
  return Math.max(0, Math.round(
    (new Date(`${end}T00:00:00`) - new Date(`${start}T00:00:00`)) / 86400000
  ));
};

const getLockerStatus = (locker) => {
  if (locker.maintenance) return "Maintenance";
  if (!locker.assignment) return "Available";
  return locker.assignment.expiryDate < getToday() ? "Expired" : "Occupied";
};

const createInitialLockers = () => {
  const today = getToday();
  return Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    const locker = {
      id: `locker-${n}`,
      number: `L-${String(n).padStart(3, "0")}`,
      zone: n <= 6 ? "Male Section" : "Female Section",
      type: n % 3 === 0 ? "Premium" : "Standard",
      maintenance: n === 10,
      assignment: null,
      history: []
    };

    if (n === 2) locker.assignment = {
      memberName: "Ali Ahmed", memberId: "KX-1001",
      phone: "03001234567", membershipPlan: "Premium",
      paymentStatus: "Paid", issueDate: addDays(today, -10),
      expiryDate: addDays(today, 20)
    };

    if (n === 4) locker.assignment = {
      memberName: "Usman Khalid", memberId: "KX-1002",
      phone: "03009876543", membershipPlan: "Basic",
      paymentStatus: "Unpaid", issueDate: addDays(today, -25),
      expiryDate: addDays(today, -2)
    };

    if (n === 7) locker.assignment = {
      memberName: "Sara Ahmed", memberId: "KX-1003",
      phone: "03111234567", membershipPlan: "VIP",
      paymentStatus: "Paid", issueDate: addDays(today, -5),
      expiryDate: addDays(today, 25)
    };

    if (n === 2) locker.history = [{
      memberName: "Hassan Raza", memberId: "KX-0901",
      phone: "03005556666", issueDate: addDays(today, -90),
      expiryDate: addDays(today, -60), releaseDate: addDays(today, -60)
    }];

    return locker;
  });
};

const readLockers = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createInitialLockers();
    return JSON.parse(saved).map((locker) => ({
      ...locker,
      assignment: locker.assignment ? {
        ...locker.assignment,
        membershipPlan: locker.assignment.membershipPlan || "",
        paymentStatus: locker.assignment.paymentStatus || ""
      } : null
    }));
  } catch {
    return createInitialLockers();
  }
};

const emptyForm = {
  number: "", lockerId: "", zone: "Male Section", type: "Standard",
  memberName: "", memberId: "", phone: "", membershipPlan: "Basic",
  paymentStatus: "", issueDate: getToday(), duration: "30", extension: "30"
};

const LockerManagement = () => {
  const [lockers, setLockers] = useState(readLockers);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [screen, setScreen] = useState("list");
  const [selectedLocker, setSelectedLocker] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [notification, setNotification] = useState("");
  const [detailsEdit, setDetailsEdit] = useState({
    membershipPlan: "", paymentStatus: ""
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lockers));
  }, [lockers]);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(""), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const stats = useMemo(() => lockers.reduce((result, locker) => {
    result.total++;
    const status = getLockerStatus(locker);
    if (status === "Available") result.available++;
    if (status === "Occupied") result.occupied++;
    if (status === "Expired") result.expired++;
    if (status === "Maintenance") result.maintenance++;
    return result;
  }, { total: 0, available: 0, occupied: 0, expired: 0, maintenance: 0 }), [lockers]);

  const filteredLockers = useMemo(() => lockers.filter((locker) => {
    const status = getLockerStatus(locker);
    const matchesTab = activeTab === "all" || status.toLowerCase() === activeTab;
    const values = [
      locker.number, locker.zone, locker.type,
      locker.assignment?.memberName, locker.assignment?.memberId,
      locker.assignment?.phone, locker.assignment?.membershipPlan,
      locker.assignment?.paymentStatus
    ];
    const matchesSearch = values.filter(Boolean).some((v) =>
      String(v).toLowerCase().includes(search.toLowerCase())
    );
    return matchesTab && matchesSearch;
  }), [lockers, activeTab, search]);

  const updateForm = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const showScreen = (name) => {
    setModal(null);
    setScreen(name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setScreen("list");
    setSelectedLocker(null);
    setModal(null);
  };

  const openAddLocker = () => {
    setForm({ ...emptyForm });
    setSelectedLocker(null);
    showScreen("add");
  };

  const openAssignLocker = (locker) => {
    setSelectedLocker(locker);
    setForm({ ...emptyForm, issueDate: getToday() });
    showScreen("assign");
  };

  const openAssignMember = () => {
    const available = lockers.find((l) => getLockerStatus(l) === "Available");
    if (!available) {
      setNotification("No available lockers are currently ready for assignment.");
      return;
    }
    setSelectedLocker(null);
    setForm({ ...emptyForm, lockerId: available.id, issueDate: getToday() });
    showScreen("assign");
  };

  const openDetails = (locker) => {
    setSelectedLocker(locker);
    setDetailsEdit({
      membershipPlan: locker.assignment?.membershipPlan || "Basic",
      paymentStatus: locker.assignment?.paymentStatus || ""
    });
    showScreen("details");
  };

  const saveLocker = (e) => {
    e.preventDefault();
    if (!form.number.trim()) {
      setNotification("Please enter a locker number.");
      return;
    }
    if (lockers.some((l) => l.number.toLowerCase() === form.number.trim().toLowerCase())) {
      setNotification("This locker number already exists.");
      return;
    }

    setLockers((prev) => [...prev, {
      id: `locker-${Date.now()}`,
      number: form.number.trim(),
      zone: form.zone,
      type: form.type,
      maintenance: false,
      assignment: null,
      history: []
    }]);
    setScreen("list");
    setNotification("New locker added successfully!");
  };

  const assignLocker = (e) => {
    e.preventDefault();
    const target = selectedLocker || lockers.find((l) => l.id === form.lockerId);

    if (!target) {
      setNotification("Please select a locker.");
      return;
    }
    if (getLockerStatus(target) !== "Available") {
      setNotification("This locker is no longer available. Please choose another locker.");
      return;
    }
    if (
      !form.memberName.trim() || !form.memberId.trim() ||
      !form.phone.trim() || !form.membershipPlan ||
      !form.paymentStatus || !form.issueDate || Number(form.duration) < 1
    ) {
      setNotification("Please complete all member details.");
      return;
    }
    if (form.issueDate < getToday()) {
      setNotification("Issue date cannot be in the past.");
      return;
    }

    const expiryDate = addDays(form.issueDate, Number(form.duration));
    setLockers((prev) => prev.map((locker) =>
      locker.id === target.id ? {
        ...locker,
        assignment: {
          memberName: form.memberName.trim(),
          memberId: form.memberId.trim(),
          phone: form.phone.trim(),
          membershipPlan: form.membershipPlan,
          paymentStatus: form.paymentStatus,
          issueDate: form.issueDate,
          expiryDate
        }
      } : locker
    ));
    setScreen("list");
    setSelectedLocker(null);
    setNotification(`${target.number} assigned successfully!`);
  };

  const saveMemberSettings = () => {
    if (!selectedLocker?.assignment) return;
    if (!detailsEdit.membershipPlan || !detailsEdit.paymentStatus) {
      setNotification("Please select both membership plan and payment status.");
      return;
    }

    const updated = {
      ...selectedLocker.assignment,
      membershipPlan: detailsEdit.membershipPlan,
      paymentStatus: detailsEdit.paymentStatus
    };

    setLockers((prev) => prev.map((l) =>
      l.id === selectedLocker.id ? { ...l, assignment: updated } : l
    ));
    setSelectedLocker((prev) => ({ ...prev, assignment: updated }));
    setNotification("Membership plan and payment status updated successfully.");
  };

  const openExtend = (locker) => {
    setSelectedLocker(locker);
    setForm({ ...emptyForm, extension: "30" });
    setModal("extend");
  };

  const extendLocker = (e) => {
    e.preventDefault();
    const days = Number(form.extension);
    if (!days || days < 1 || !selectedLocker?.assignment) {
      setNotification("Enter a valid extension duration.");
      return;
    }

    const oldExpiry = selectedLocker.assignment.expiryDate;
    const start = oldExpiry < getToday() ? getToday() : oldExpiry;
    const newExpiry = addDays(start, days);

    setLockers((prev) => prev.map((l) =>
      l.id === selectedLocker.id ? {
        ...l, assignment: { ...l.assignment, expiryDate: newExpiry }
      } : l
    ));
    setSelectedLocker((prev) => ({
      ...prev, assignment: { ...prev.assignment, expiryDate: newExpiry }
    }));
    setModal(null);
    setNotification(`${selectedLocker.number} extended until ${formatDate(newExpiry)}.`);
  };

  const releaseLocker = (locker) => {
    if (!window.confirm(`Release ${locker.number} from its current member?`)) return;

    setLockers((prev) => prev.map((item) => {
      if (item.id !== locker.id || !item.assignment) return item;
      return {
        ...item,
        assignment: null,
        history: [{ ...item.assignment, releaseDate: getToday() }, ...item.history]
      };
    }));
    if (selectedLocker?.id === locker.id) {
      setSelectedLocker({ ...locker, assignment: null });
    }
    setNotification(`${locker.number} released successfully!`);
  };

  const toggleMaintenance = (locker) => {
    if (!locker.maintenance && locker.assignment) {
      setNotification("Release the current member before maintenance.");
      return;
    }
    setLockers((prev) => prev.map((item) =>
      item.id === locker.id ? { ...item, maintenance: !item.maintenance } : item
    ));
    setSelectedLocker((prev) => prev?.id === locker.id
      ? { ...prev, maintenance: !prev.maintenance } : prev);
    setNotification(locker.maintenance
      ? `${locker.number} is now available.`
      : `${locker.number} moved to maintenance.`);
  };

  const deleteLocker = (locker) => {
    if (locker.assignment) {
      setNotification("Release this locker before deleting it.");
      return;
    }
    if (!window.confirm(`Delete locker ${locker.number}?`)) return;
    setLockers((prev) => prev.filter((item) => item.id !== locker.id));
    setScreen("list");
    setNotification("Locker deleted successfully.");
  };

  const statusClass = (status) => status.toLowerCase().replace(/\s+/g, "-");
  const getRemainingDays = (date) => getDuration(getToday(), date);

  const ScreenHeader = ({ title, subtitle }) => (
    <div className="locker-screen-heading">
      <button type="button" className="locker-back-btn locker-3d-dark" onClick={goBack}>
        <ArrowLeft size={18} /> Back to Locker Management
      </button>
      <div className="locker-screen-title">
        <span>LOCKER MANAGEMENT</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );

  const Notification = () => notification ? (
    <div className="locker-toast">
      <CheckCircle2 size={19} />
      {notification}
      <button type="button" onClick={() => setNotification("")}><X size={17} /></button>
    </div>
  ) : null;

  // ADD LOCKER: separate full screen
  if (screen === "add") {
    return (
      <div className="locker-page locker-independent-screen">
        <ScreenHeader title="Add New Locker" subtitle="Register a new locker in your gym." />
        <div className="locker-screen-form-card">
          <div className="locker-screen-card-heading">
            <div className="locker-screen-card-icon"><LockKeyhole size={23} /></div>
            <div><h2>Locker Information</h2><p>Enter the details of the new locker below.</p></div>
          </div>
          <form onSubmit={saveLocker}>
            <div className="locker-form-group">
              <label>Locker Number *</label>
              <div className="locker-input-wrapper">
                <Hash size={18} />
                <input value={form.number} onChange={(e) => updateForm("number", e.target.value)} placeholder="e.g. L-013" required />
              </div>
            </div>
            <div className="locker-form-grid">
              <div className="locker-form-group">
                <label>Locker Section</label>
                <select value={form.zone} onChange={(e) => updateForm("zone", e.target.value)}>
                  <option>Male Section</option><option>Female Section</option><option>General Section</option>
                </select>
              </div>
              <div className="locker-form-group">
                <label>Locker Type</label>
                <select value={form.type} onChange={(e) => updateForm("type", e.target.value)}>
                  <option>Standard</option><option>Premium</option>
                </select>
              </div>
            </div>
            <div className="locker-screen-actions">
              <button type="button" className="locker-cancel-btn locker-3d-dark" onClick={goBack}>Cancel</button>
              <button type="submit" className="locker-primary-btn locker-3d-btn"><Plus size={17} /> Add Locker</button>
            </div>
          </form>
        </div>
        <Notification />
      </div>
    );
  }

  // ASSIGN MEMBER: separate full screen
  if (screen === "assign") {
    const availableLockers = lockers.filter((l) => getLockerStatus(l) === "Available");
    const chosenLocker = selectedLocker || lockers.find((l) => l.id === form.lockerId);

    return (
      <div className="locker-page locker-independent-screen">
        <ScreenHeader title="Assign Member" subtitle="Assign an available locker to a gym member." />
        <div className="locker-screen-form-card locker-assign-screen-card">
          <div className="locker-screen-card-heading">
            <div className="locker-screen-card-icon"><UserRound size={23} /></div>
            <div><h2>Member Assignment Details</h2><p>Complete the member and locker information.</p></div>
          </div>
          <form onSubmit={assignLocker}>
            {selectedLocker ? (
              <div className="locker-selected-info">
                <LockKeyhole size={23} />
                <div><strong>{selectedLocker.number}</strong><span>{selectedLocker.zone} · {selectedLocker.type}</span></div>
                <span className="locker-status available"><i /> Available</span>
              </div>
            ) : (
              <div className="locker-form-group">
                <label>Select Available Locker *</label>
                <div className="locker-input-wrapper">
                  <LockKeyhole size={18} />
                  <select value={form.lockerId} onChange={(e) => updateForm("lockerId", e.target.value)} required>
                    {availableLockers.map((locker) => (
                      <option key={locker.id} value={locker.id}>
                        {locker.number} — {locker.zone} ({locker.type})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="locker-form-group">
              <label>Member Name *</label>
              <div className="locker-input-wrapper">
                <UserRound size={18} />
                <input value={form.memberName} onChange={(e) => updateForm("memberName", e.target.value)} placeholder="Enter member name" required />
              </div>
            </div>

            <div className="locker-form-grid">
              <div className="locker-form-group">
                <label>Member ID *</label>
                <div className="locker-input-wrapper">
                  <Hash size={18} />
                  <input value={form.memberId} onChange={(e) => updateForm("memberId", e.target.value)} placeholder="KX-1004" required />
                </div>
              </div>
              <div className="locker-form-group">
                <label>Phone Number *</label>
                <div className="locker-input-wrapper">
                  <Phone size={18} />
                  <input type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="03XXXXXXXXX" required />
                </div>
              </div>
            </div>

            <div className="locker-form-grid">
              <div className="locker-form-group">
                <label>Membership Plan *</label>
                <select value={form.membershipPlan} onChange={(e) => updateForm("membershipPlan", e.target.value)} required>
                  <option value="Basic">Basic</option><option value="Premium">Premium</option><option value="VIP">VIP</option>
                </select>
              </div>
              <div className="locker-form-group">
                <label>Payment Status *</label>
                <select value={form.paymentStatus} onChange={(e) => updateForm("paymentStatus", e.target.value)} required>
                  <option value="" disabled>Select payment status</option>
                  <option value="Paid">Paid</option><option value="Unpaid">Unpaid</option>
                </select>
              </div>
            </div>

            <div className="locker-form-grid">
              <div className="locker-form-group">
                <label>Issue Date *</label>
                <div className="locker-input-wrapper">
                  <CalendarDays size={18} />
                  <input type="date" min={getToday()} value={form.issueDate} onChange={(e) => updateForm("issueDate", e.target.value)} required />
                </div>
              </div>
              <div className="locker-form-group">
                <label>Duration *</label>
                <select value={form.duration} onChange={(e) => updateForm("duration", e.target.value)}>
                  <option value="7">7 Days</option><option value="15">15 Days</option>
                  <option value="30">30 Days</option><option value="60">60 Days</option>
                  <option value="90">90 Days</option><option value="180">180 Days</option>
                  <option value="365">1 Year</option>
                </select>
              </div>
            </div>

            <div className="locker-expiry-preview">
              <CalendarDays size={19} />
              <div><small>Automatically calculated expiry date</small><strong>{formatDate(addDays(form.issueDate, Number(form.duration)))}</strong></div>
            </div>

            <div className="locker-screen-actions">
              <button type="button" className="locker-cancel-btn locker-3d-dark" onClick={goBack}>Cancel</button>
              <button type="submit" className="locker-primary-btn locker-3d-btn" disabled={!chosenLocker}>
                <CheckCircle2 size={17} /> Assign Locker
              </button>
            </div>
          </form>
        </div>
        <Notification />
      </div>
    );
  }

  // VIEW DETAILS: separate full screen
  if (screen === "details" && selectedLocker) {
    const locker = lockers.find((l) => l.id === selectedLocker.id) || selectedLocker;
    const status = getLockerStatus(locker);
    const assignment = locker.assignment;

    return (
      <div className="locker-page locker-independent-screen">
        <ScreenHeader title="Locker Details" subtitle="View and manage locker and member information." />
        <div className="locker-screen-form-card locker-details-screen-card">
          <div className="locker-details-top">
            <div className="locker-details-icon"><LockKeyhole size={29} /></div>
            <div><h3>{locker.number}</h3><p>{locker.zone} · {locker.type}</p></div>
            <span className={`locker-status ${statusClass(status)}`}><i /> {status}</span>
          </div>

          {assignment ? (
            <>
              <h4 className="locker-detail-subtitle">Assigned Member Information</h4>
              <div className="locker-detail-grid">
                <div><UserRound size={17} /><small>Member Name</small><strong>{assignment.memberName}</strong></div>
                <div><Hash size={17} /><small>Member ID</small><strong>{assignment.memberId}</strong></div>
                <div><Phone size={17} /><small>Phone Number</small><strong>{assignment.phone}</strong></div>
                <div className="locker-form-group">
                  <CheckCircle2 size={17} /><small>Membership Plan</small>
                  <select value={detailsEdit.membershipPlan} onChange={(e) => setDetailsEdit((p) => ({ ...p, membershipPlan: e.target.value }))}>
                    <option value="Basic">Basic</option><option value="Premium">Premium</option><option value="VIP">VIP</option>
                  </select>
                </div>
                <div className="locker-form-group">
                  <CheckCircle2 size={17} /><small>Payment Status</small>
                  <select value={detailsEdit.paymentStatus} onChange={(e) => setDetailsEdit((p) => ({ ...p, paymentStatus: e.target.value }))}>
                    <option value="" disabled>Select payment status</option>
                    <option value="Paid">Paid</option><option value="Unpaid">Unpaid</option>
                  </select>
                </div>
                <div><CalendarDays size={17} /><small>Issue Date</small><strong>{formatDate(assignment.issueDate)}</strong></div>
                <div><CalendarDays size={17} /><small>Expiry Date</small><strong>{formatDate(assignment.expiryDate)}</strong></div>
                <div><Clock size={17} /><small>Total Duration</small><strong>{getDuration(assignment.issueDate, assignment.expiryDate)} Days</strong></div>
              </div>
              <div className="locker-detail-actions">
                <button type="button" className="locker-primary-btn locker-3d-btn" onClick={saveMemberSettings}><CheckCircle2 size={17} /> Save Member Details</button>
                <button type="button" className="locker-primary-btn locker-3d-btn" onClick={() => openExtend(locker)}><RefreshCw size={17} /> Extend</button>
                <button type="button" className="locker-release-btn locker-3d-dark" onClick={() => releaseLocker(locker)}><Unlock size={17} /> Release Locker</button>
              </div>
            </>
          ) : (
            <div className="locker-detail-unassigned">
              <LockKeyholeOpen size={30} />
              <h3>{locker.maintenance ? "Locker Under Maintenance" : "Locker Is Not Assigned"}</h3>
              <p>{locker.maintenance ? "This locker is currently unavailable." : "This locker is ready to be assigned to a member."}</p>
              {!locker.maintenance && (
                <button type="button" className="locker-primary-btn locker-3d-btn" onClick={() => openAssignLocker(locker)}>
                  <UserRound size={17} /> Assign Member
                </button>
              )}
            </div>
          )}

          <div className="locker-detail-history">
            <h4><History size={17} /> Previous Assignments</h4>
            {locker.history.length ? locker.history.map((record, index) => (
              <div className="locker-detail-history-row" key={index}>
                <div><strong>{record.memberName}</strong><small>{record.memberId}</small></div>
                <div><small>Released</small><strong>{formatDate(record.releaseDate)}</strong></div>
              </div>
            )) : <p>No previous assignment records.</p>}
          </div>

          {!assignment && (
            <div className="locker-management-actions">
              <button type="button" className="locker-maintenance-btn locker-3d-dark" onClick={() => toggleMaintenance(locker)}>
                <Wrench size={16} /> {locker.maintenance ? "Mark Available" : "Move to Maintenance"}
              </button>
              <button type="button" className="locker-delete-btn locker-3d-dark" onClick={() => deleteLocker(locker)}>
                <Trash2 size={16} /> Delete Locker
              </button>
            </div>
          )}
        </div>

        {modal === "extend" && (
          <div className="locker-modal-overlay" onClick={() => setModal(null)}>
            <div className="locker-modal" onClick={(e) => e.stopPropagation()}>
              <div className="locker-modal-header">
                <div><span>LOCKER MANAGEMENT</span><h2>Extend Locker Duration</h2></div>
                <button type="button" className="locker-modal-close locker-3d-dark" onClick={() => setModal(null)}><X size={21} /></button>
              </div>
              <form onSubmit={extendLocker}>
                <div className="locker-selected-info">
                  <RefreshCw size={23} />
                  <div><strong>{selectedLocker?.number}</strong><span>{selectedLocker?.assignment?.memberName}</span></div>
                </div>
                <div className="locker-expiry-details">
                  <div><small>Current Expiry</small><strong>{formatDate(selectedLocker?.assignment?.expiryDate)}</strong></div>
                  <ArrowUpRight size={20} />
                  <div><small>New Expiry</small><strong>{formatDate(addDays(selectedLocker?.assignment?.expiryDate < getToday() ? getToday() : selectedLocker?.assignment?.expiryDate, Number(form.extension)))}</strong></div>
                </div>
                <div className="locker-form-group">
                  <label>Extend By</label>
                  <select value={form.extension} onChange={(e) => updateForm("extension", e.target.value)}>
                    <option value="7">7 Days</option><option value="15">15 Days</option>
                    <option value="30">30 Days</option><option value="60">60 Days</option>
                    <option value="90">90 Days</option><option value="180">180 Days</option>
                  </select>
                </div>
                <div className="locker-modal-actions">
                  <button type="button" className="locker-cancel-btn locker-3d-dark" onClick={() => setModal(null)}>Cancel</button>
                  <button type="submit" className="locker-primary-btn locker-3d-btn"><RefreshCw size={17} /> Extend Duration</button>
                </div>
              </form>
            </div>
          </div>
        )}
        <Notification />
      </div>
    );
  }

  return (
    <div className="locker-page">
      <div className="locker-page-header">
        <div>
          {/* <div className="locker-eyebrow"><span className="locker-eyebrow-dot" /> KINETIX ADMIN PANEL</div> */}
          <h1>Locker <span>Management</span></h1>
          {/* <p>Manage lockers, member assignments and locker rental periods.</p> */}
        </div>
        <div className="locker-header-actions">
          <button type="button" className="locker-primary-btn locker-assign-member-btn locker-3d-btn" onClick={openAssignMember}><UserRound size={19} /> Assign Member</button>
          <button type="button" className="locker-primary-btn locker-3d-btn" onClick={openAddLocker}><Plus size={19} /> Add New Locker</button>
        </div>
      </div>

      <div className="locker-stats-grid">
        {[
          ["Total Lockers", stats.total, "Registered lockers", <LockKeyhole size={23} />, "green"],
          ["Available", stats.available, "Ready for assignment", <LockKeyholeOpen size={23} />, "available"],
          ["Occupied", stats.occupied, "Currently assigned", <Users size={23} />, "occupied"],
          ["Expired", stats.expired, "Require attention", <AlertCircle size={23} />, "expired"],
          ["Maintenance", stats.maintenance, "Under maintenance", <Wrench size={23} />, "maintenance"]
        ].map(([label, count, note, icon, color]) => (
          <div className="locker-stat-card" key={label}>
            <div className={`locker-stat-icon ${color}`}>{icon}</div>
            <div><p>{label}</p><h2>{count}</h2><span>{note}</span></div>
          </div>
        ))}
      </div>

      <div className="locker-overview-card">
        <div className="locker-section-heading">
          <div><h2>Locker Overview</h2><p>Current availability and occupancy summary</p></div>
          <span className="locker-live-label"><span /> LIVE STATUS</span>
        </div>
        <div className="locker-overview-bar">
          {stats.total > 0 && <>
            <div className="overview-segment occupied" style={{ width: `${stats.occupied / stats.total * 100}%` }} />
            <div className="overview-segment available" style={{ width: `${stats.available / stats.total * 100}%` }} />
            <div className="overview-segment expired" style={{ width: `${stats.expired / stats.total * 100}%` }} />
            <div className="overview-segment maintenance" style={{ width: `${stats.maintenance / stats.total * 100}%` }} />
          </>}
        </div>
        <div className="locker-overview-legend">
          <span><i className="dot-occupied" /> Occupied ({stats.occupied})</span>
          <span><i className="dot-available" /> Available ({stats.available})</span>
          <span><i className="dot-expired" /> Expired ({stats.expired})</span>
          <span><i className="dot-maintenance" /> Maintenance ({stats.maintenance})</span>
        </div>
      </div>

      <div className="locker-list-card">
        <div className="locker-section-heading locker-list-heading">
          <div><h2>All Lockers</h2><p>View and manage individual locker assignments</p></div>
          <div className="locker-search">
            <Search size={18} />
            <input placeholder="Search locker or member..." value={search} onChange={(e) => setSearch(e.target.value)} />
            {search && <button type="button" onClick={() => setSearch("")}><X size={16} /></button>}
          </div>
        </div>

        <div className="locker-filter-tabs">
          {[
            ["all", "All Lockers", stats.total],
            ["available", "Available", stats.available],
            ["occupied", "Occupied", stats.occupied],
            ["expired", "Expired", stats.expired],
            ["maintenance", "Maintenance", stats.maintenance]
          ].map(([id, label, count]) => (
            <button type="button" key={id} className={activeTab === id ? "active" : ""} onClick={() => setActiveTab(id)}>
              {label}<span>{count}</span>
            </button>
          ))}
        </div>

        <div className="locker-table-wrapper">
          <table className="locker-table">
            <thead><tr>
              <th>LOCKER</th><th>MEMBER NAME</th><th>MEMBERSHIP PLAN</th>
              <th>PAYMENT STATUS</th><th>ISSUE DATE</th><th>EXPIRY DATE</th>
              <th>DURATION LEFT</th><th>STATUS</th><th>ACTIONS</th>
            </tr></thead>
            <tbody>
              {filteredLockers.map((locker) => {
                const status = getLockerStatus(locker);
                const a = locker.assignment;
                const remaining = a ? getRemainingDays(a.expiryDate) : null;
                return (
                  <tr key={locker.id}>
                    <td><div className="locker-number-cell"><div className="locker-mini-icon"><LockKeyhole size={19} /></div><div><strong>{locker.number}</strong><small>{locker.zone}</small></div></div></td>
                    <td>{a ? <div className="locker-member-cell"><strong>{a.memberName}</strong><small>{a.memberId}</small></div> : <span className="locker-empty-text">{status === "Maintenance" ? "Under maintenance" : "Not assigned"}</span>}</td>
                    <td>{a ? <span className="locker-plan-label">{a.membershipPlan || "Not set"}</span> : "—"}</td>
                    <td>{a ? <span className={`locker-payment-status ${(a.paymentStatus || "Not set").toLowerCase().replace(/\s+/g, "-")}`}><i />{a.paymentStatus || "Not set"}</span> : "—"}</td>
                    <td>{a ? formatDate(a.issueDate) : "—"}</td>
                    <td>{a ? formatDate(a.expiryDate) : "—"}</td>
                    <td>{a ? <span className={`locker-days ${remaining === 0 ? "zero" : remaining < 7 ? "warning" : ""}`}>{status === "Expired" ? "Expired" : `${remaining} days`}</span> : "—"}</td>
                    <td><span className={`locker-status ${statusClass(status)}`}><i />{status}</span></td>
                    <td><div className="locker-action-buttons">
                      <button type="button" className="locker-3d-dark" title="View details" onClick={() => openDetails(locker)}><Eye size={17} /></button>
                      {status === "Available" && <button type="button" className="locker-3d-btn" title="Assign locker" onClick={() => openAssignLocker(locker)}><UserRound size={17} /></button>}
                      {(status === "Occupied" || status === "Expired") && <>
                        <button type="button" className="locker-3d-dark" title="Extend duration" onClick={() => openExtend(locker)}><RefreshCw size={17} /></button>
                        <button type="button" className="locker-3d-dark" title="Release locker" onClick={() => releaseLocker(locker)}><Unlock size={17} /></button>
                      </>}
                    </div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!filteredLockers.length && <div className="locker-empty-state"><Search size={32} /><h3>No lockers found</h3><p>Try changing your search or filter.</p></div>}
        </div>
        <div className="locker-table-footer">Showing <strong>{filteredLockers.length}</strong> of <strong>{lockers.length}</strong> lockers</div>
      </div>

      <div className="locker-history-card">
        <div className="locker-section-heading"><div><h2><History size={21} /> Recent Assignment History</h2><p>Previous locker users and their assignment periods</p></div></div>
        <div className="locker-history-list">
          {lockers.flatMap((locker) => locker.history.map((record, index) => ({
            ...record, lockerNumber: locker.number, historyId: `${locker.id}-${index}`
          }))).sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, 8).map((record) => (
            <div className="locker-history-item" key={record.historyId}>
              <div className="history-icon"><History size={19} /></div>
              <div className="history-member"><strong>{record.memberName}</strong><small>{record.memberId} · {record.lockerNumber}</small></div>
              <div className="history-date"><small>Issue Date</small><strong>{formatDate(record.issueDate)}</strong></div>
              <div className="history-date"><small>Release Date</small><strong>{formatDate(record.releaseDate)}</strong></div>
              <span className="history-completed"><CheckCircle2 size={15} /> Released</span>
            </div>
          ))}
          {lockers.every((l) => !l.history.length) && <div className="locker-history-empty">No previous assignment history available.</div>}
        </div>
      </div>

      {modal === "extend" && (
        <div className="locker-modal-overlay" onClick={() => setModal(null)}>
          <div className="locker-modal" onClick={(e) => e.stopPropagation()}>
            <div className="locker-modal-header">
              <div><span>LOCKER MANAGEMENT</span><h2>Extend Locker Duration</h2></div>
              <button type="button" className="locker-modal-close locker-3d-dark" onClick={() => setModal(null)}><X size={21} /></button>
            </div>
            <form onSubmit={extendLocker}>
              <div className="locker-selected-info"><RefreshCw size={23} /><div><strong>{selectedLocker?.number}</strong><span>{selectedLocker?.assignment?.memberName}</span></div></div>
              <div className="locker-expiry-details">
                <div><small>Current Expiry</small><strong>{formatDate(selectedLocker?.assignment?.expiryDate)}</strong></div>
                <ArrowUpRight size={20} />
                <div><small>New Expiry</small><strong>{formatDate(addDays(selectedLocker?.assignment?.expiryDate < getToday() ? getToday() : selectedLocker?.assignment?.expiryDate, Number(form.extension)))}</strong></div>
              </div>
              <div className="locker-form-group"><label>Extend By</label>
                <select value={form.extension} onChange={(e) => updateForm("extension", e.target.value)}>
                  <option value="7">7 Days</option><option value="15">15 Days</option><option value="30">30 Days</option><option value="60">60 Days</option><option value="90">90 Days</option><option value="180">180 Days</option>
                </select>
              </div>
              <div className="locker-modal-actions">
                <button type="button" className="locker-cancel-btn locker-3d-dark" onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="locker-primary-btn locker-3d-btn"><RefreshCw size={17} /> Extend Duration</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Notification />
    </div>
  );
};

export default LockerManagement;