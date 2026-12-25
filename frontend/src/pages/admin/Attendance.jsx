import React, { useState, useRef, useEffect } from "react";
import { 
  Calendar, Search, Users, UserCheck, ShieldCheck, 
  CheckCircle, Flame, Trophy, Target, ChevronDown, 
  ChevronLeft, ChevronRight, ArrowLeft, MoreVertical, 
  Download, Eye, Trash2, Mail, Phone, MapPin, ShieldAlert, QrCode, Filter
} from "lucide-react";
import "./Attendance.css";

// === DATA GENERATOR FUNCTION (MIXED & FILTERS) ===
const generateMixedData = (membersCount, trainersCount, staffCount, dateStr) => {
  const firstNames = ["Ali", "Ayesha", "Rahima", "Usman", "Sara", "Hamza", "Zainab", "Bilal", "Fatima", "Daniyal", "Sana", "Omer", "Hira", "Tariq", "Noor"];
  const lastNames = ["Khan", "Malik", "Sheikh", "Ahmed", "Raza", "Eman", "Fatima", "Noor", "Farooq", "Siddiqui", "Ali"];
  
  // Female names list
  const femaleNames = ["Ayesha", "Rahima", "Sara", "Zainab", "Fatima", "Sana", "Hira", "Noor"];
  
  // Male and Female Image pools (pravatar.cc IDs)
  const maleImages = [11, 12, 13, 14, 15, 33, 51, 52, 53, 59, 60, 68];
  const femaleImages = [1, 5, 9, 10, 20, 21, 25, 44, 45, 47, 49, 50];

  const members = [];
  const trainers = [];
  const staff = [];

  const displayDate = new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  for (let i = 0; i < membersCount; i++) {
    const fName = firstNames[i % firstNames.length];
    const lName = lastNames[i % lastNames.length];
    const isFemale = femaleNames.includes(fName);
    
    // Choose image based on gender
    const imgId = isFemale 
      ? femaleImages[i % femaleImages.length] 
      : maleImages[i % maleImages.length];

    const isAbsent = i % 10 === 0; // Every 10th member is absent

    members.push({
      id: `m-${i + 1}`, name: `${fName} ${lName}`, 
      time: isAbsent ? "-" : `0${9 + (i % 2)}:${10 + (i % 50)} AM`, 
      date: isAbsent ? "-" : displayDate, 
      role: "Member", 
      status: isAbsent ? "Absent" : "Checked In",
      streak: `${(i % 20) + 1} Days`, 
      img: `https://i.pravatar.cc/150?img=${imgId}`, 
      email: `${fName.toLowerCase()}${i}@kinetix.com`,
      phone: `+92 300 12345${i % 100}`, joinDate: "2025-01-15", plan: i % 3 === 0 ? "Platinum" : i % 2 === 0 ? "Gold" : "Silver", address: "Gulberg, Lahore"
    });
  }

  for (let i = 0; i < trainersCount; i++) {
    const fName = firstNames[i % firstNames.length];
    const isFemale = femaleNames.includes(fName);
    const imgId = isFemale 
      ? femaleImages[(i + 5) % femaleImages.length] 
      : maleImages[(i + 5) % maleImages.length];

    trainers.push({
      id: `t-${i + 1}`, name: `${fName} Trainer`, 
      time: `08:0${i} AM`, 
      date: displayDate,
      role: "Trainer", status: "Checked In",
      streak: `${i + 10} Days`, 
      img: `https://i.pravatar.cc/150?img=${imgId}`, 
      email: `trainer${i}@kinetix.com`,
      phone: `+92 321 98765${i}`, joinDate: "2022-01-10", plan: "Staff", address: "DHA, Karachi"
    });
  }

  for (let i = 0; i < staffCount; i++) {
    const fName = firstNames[i % firstNames.length];
    const isFemale = femaleNames.includes(fName);
    const imgId = isFemale 
      ? femaleImages[(i + 10) % femaleImages.length] 
      : maleImages[(i + 10) % maleImages.length];

    staff.push({
      id: `s-${i + 1}`, name: `${fName} Staff`, 
      time: `07:1${i} AM`, 
      date: displayDate,
      role: "Staff", status: "Checked In",
      streak: `${i + 5} Days`, 
      img: `https://i.pravatar.cc/150?img=${imgId}`, 
      email: `staff${i}@kinetix.com`,
      phone: `+92 333 45678${i}`, joinDate: "2024-09-01", plan: "Staff", address: "Model Town, Lahore"
    });
  }

  const mixed = [];
  let mIndex = 0, tIndex = 0, sIndex = 0;

  while (mIndex < members.length || tIndex < trainers.length || sIndex < staff.length) {
    if (mIndex < members.length) mixed.push(members[mIndex++]);
    if (mIndex < members.length) mixed.push(members[mIndex++]);
    if (tIndex < trainers.length) mixed.push(trainers[tIndex++]);
    if (sIndex < staff.length) mixed.push(staff[sIndex++]);
  }

  return mixed;
};

const mockDatabase = {
  "2026-12-09": { 
    stats: { members: 118, trainers: 9, staff: 5, totalMembers: 150, totalTrainers: 10, totalStaff: 8 },
    allRecords: generateMixedData(118, 9, 5, "2026-12-09")
  },
  "2026-12-08": { 
    stats: { members: 124, trainers: 8, staff: 6, totalMembers: 150, totalTrainers: 10, totalStaff: 8 },
    allRecords: generateMixedData(124, 8, 6, "2026-12-08")
  }
};

const Attendance = () => {
  const [currentView, setCurrentView] = useState("dashboard"); 
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [filterStatus, setFilterStatus] = useState("All Status");
  const [filterStreak, setFilterStreak] = useState("All Streaks");
  
  const today = new Date();
  const todayString = today.toISOString().split("T")[0]; 
  const defaultDate = mockDatabase[todayString] ? todayString : "2026-12-09";
  
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [openActionId, setOpenActionId] = useState(null);
  const actionMenuRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(event.target)) setOpenActionId(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentData = mockDatabase[selectedDate] || { 
    stats: { members: 0, trainers: 0, staff: 0, totalMembers: 150, totalTrainers: 10, totalStaff: 8 }, 
    allRecords: [] 
  };
  
  const { stats, allRecords } = currentData;

  const filteredListData = allRecords.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All Status" ? true : item.status === filterStatus;

    let matchesStreak = true;
    if (filterStreak === "High Streak (10+ Days)") {
      matchesStreak = parseInt(item.streak) >= 10;
    } else if (filterStreak === "Low Streak (< 10 Days)") {
      matchesStreak = parseInt(item.streak) < 10;
    }

    return matchesSearch && matchesStatus && matchesStreak;
  });

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredListData.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredListData.length / recordsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleActionClick = (row, action) => {
    setSelectedRecord(row);
    setOpenActionId(null);
    if (action === "profile") setCurrentView("profile");
    if (action === "remove") setCurrentView("remove");
    if (action === "qr") setCurrentView("qr");
  };

  const handleRemoveConfirm = () => { alert(`${selectedRecord.name}'s record removed.`); setCurrentView("dashboard"); };

  const changeDate = (days) => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + days);
    setSelectedDate(current.toISOString().split("T")[0]);
    setCurrentPage(1);
  };

  const ActionMenu = ({ row }) => (
    <div className="action-menu-wrapper" ref={openActionId === row.id ? actionMenuRef : null}>
      <button className="icon-btn" onClick={(e) => { e.stopPropagation(); setOpenActionId(openActionId === row.id ? null : row.id); }}>
        <MoreVertical size={20} />
      </button>
      {openActionId === row.id && (
        <div className="action-dropdown">
          <button onClick={() => handleActionClick(row, "profile")}><Eye size={16} /> View Profile</button>
          <button onClick={() => handleActionClick(row, "qr")}><QrCode size={16} /> Show QR Code</button>
          <button className="text-red" onClick={() => handleActionClick(row, "remove")}><Trash2 size={16} /> Remove Record</button>
        </div>
      )}
    </div>
  );

  // ==========================================
  // VIEW 1: PROFILE PAGE
  // ==========================================
  if (currentView === "profile" && selectedRecord) {
    return (
      <div className="attendance-container">
        <div className="full-list-header">
          <button className="btn-secondary" onClick={() => setCurrentView("dashboard")}><ArrowLeft size={18} /> Back</button>
          <h1>Profile: <span style={{ color: "var(--dash-accent, #03ea04)" }}>{selectedRecord.name}</span></h1> 
        </div>
        <div className="profile-page-layout">
          <div className="profile-card glass-panel">
            <img src={selectedRecord.img} alt={selectedRecord.name} className="profile-avatar-lg" />
            <h2>{selectedRecord.name}</h2> 
            <span className={`role-badge ${selectedRecord.role.toLowerCase()}`}>{selectedRecord.role}</span>
            <div className="profile-contact-info">
              <div className="info-row"><Mail size={16} /> {selectedRecord.email}</div>
              <div className="info-row"><Phone size={16} /> {selectedRecord.phone}</div>
              <div className="info-row"><MapPin size={16} /> {selectedRecord.address}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
            <div className="profile-details-card glass-panel">
              <h3>Basic Information</h3>
              <div className="details-grid">
                <div className="detail-item"><span>Full Name</span><strong>{selectedRecord.name}</strong></div>
                <div className="detail-item"><span>Role</span><strong>{selectedRecord.role}</strong></div>
                <div className="detail-item"><span>Email</span><strong>{selectedRecord.email}</strong></div>
                <div className="detail-item"><span>Phone</span><strong>{selectedRecord.phone}</strong></div>
              </div>
            </div>
            <div className="profile-details-card glass-panel">
              <h3>Attendance Details</h3>
              <div className="details-grid">
                <div className="detail-item">
                  <span>Status</span>
                  <strong className={selectedRecord.status === 'Absent' ? 'text-red' : 'text-green'}>
                    {selectedRecord.status === 'Absent' ? <ShieldAlert size={16}/> : <CheckCircle size={16}/>} {selectedRecord.status}
                  </strong>
                </div>
                <div className="detail-item"><span>Time</span><strong>{selectedRecord.time}</strong></div>
                <div className="detail-item"><span>Streak</span><strong className="text-orange"><Flame size={16}/> {selectedRecord.streak}</strong></div>
                <div className="detail-item"><span>Plan</span><strong>{selectedRecord.plan}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: REMOVE RECORD
  // ==========================================
  if (currentView === "remove" && selectedRecord) {
    return (
      <div className="attendance-container">
        <div className="full-list-header">
          <button className="btn-secondary" onClick={() => setCurrentView("dashboard")}><ArrowLeft size={18} /> Cancel</button>
          <h1>Remove Record</h1>
        </div>
        <div className="remove-page-container glass-panel">
          <div className="warning-icon"><ShieldAlert size={48} /></div>
          <h2>Remove attendance record?</h2>
          <p>Record for <strong>{selectedRecord.name}</strong> on <strong>{selectedDate}</strong> will be permanently deleted.</p>
          <div className="remove-preview-card">
             <img src={selectedRecord.img} alt={selectedRecord.name} className="avatar" />
             <div><h4>{selectedRecord.name}</h4><p>{selectedRecord.role} • {selectedRecord.time}</p></div>
          </div>
          <div className="remove-actions">
            <button className="btn-secondary" onClick={() => setCurrentView("dashboard")}>Cancel</button>
            <button className="btn-danger" onClick={handleRemoveConfirm}><Trash2 size={18} /> Yes, Remove</button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 3: QR CODE PAGE
  // ==========================================
  if (currentView === "qr" && selectedRecord) {
    return (
      <div className="attendance-container">
        <div className="full-list-header">
          <button className="btn-secondary" onClick={() => setCurrentView("dashboard")}><ArrowLeft size={18} /> Back</button>
          <h1>QR Code: <span style={{ color: "var(--dash-accent, #03ea04)" }}>{selectedRecord.name}</span></h1> 
        </div>
        
        <div className="qr-page-container glass-panel">
          <div className="qr-header">
            <h2>Scan to Check-In</h2>
            <p>Use the Kinetix App to scan this code.</p>
          </div>
          
          <div className="qr-image-wrapper">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=KINETIX-${selectedRecord.id}`} 
              alt="QR Code" 
            />
          </div>
          
          <div className="qr-footer">
            <h3>{selectedRecord.name}</h3>
            <span className={`role-badge ${selectedRecord.role.toLowerCase()}`}>{selectedRecord.role}</span>
            <p>ID: {selectedRecord.id}</p>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 4: MAIN DASHBOARD
  // ==========================================
  return (
    <div className="attendance-container">
      
      {/* HEADER */}
      <div className="attendance-header">
        <div className="header-left">
          <div className="header-icon"><CheckCircle size={24} /></div>
          <div><h1>Attendance</h1><p>Track member attendance and streaks</p></div>
        </div>

        <div className="date-nav-wrapper">
          <button className="date-nav-btn" onClick={() => changeDate(-1)}><ChevronLeft size={20} /></button>
          <div className="date-display">
            <Calendar size={18} />
            <span>{new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <button className="date-nav-btn" onClick={() => changeDate(1)}><ChevronRight size={20} /></button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="attendance-stats">
        <div className="stat-card">
          <div className="stat-icon blue"><Users size={24} /></div>
          <div className="stat-info"><p>Members Checked In</p><div className="stat-value"><h2>{stats.members} <span className="slash">/</span> {stats.totalMembers}</h2></div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><UserCheck size={24} /></div>
          <div className="stat-info"><p>Trainers Present</p><div className="stat-value"><h2>{stats.trainers} <span className="slash">/</span> {stats.totalTrainers}</h2></div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><ShieldCheck size={24} /></div>
          <div className="stat-info"><p>Staff Present</p><div className="stat-value"><h2>{stats.staff} <span className="slash">/</span> {stats.totalStaff}</h2></div></div>
        </div>
        <div className="stat-card active-status">
          <div className="stat-icon active"><CheckCircle size={24} /></div>
          <div className="stat-info"><p>Active Status</p><h2 className="online-text">Online <span className="dot"></span></h2></div>
        </div>
      </div>

      {/* NAYA CARD: FILTERS (Table se alag) */}
      <div className="attendance-section glass-panel filter-card">
        <div className="list-controls" style={{ marginBottom: 0 }}>
          
          <div className="search-bar-inline">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={searchTerm} 
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} 
            />
          </div>

          <div className="filter-actions-wrapper">
            <div className="filter-dropdown-wrapper">
              <Filter size={16} className="filter-icon" />
              <select 
                className="filter-select"
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
              >
                <option value="All Status">All Status</option>
                <option value="Checked In">Checked In</option>
                <option value="Absent">Absent</option>
              </select>
            </div>

            <div className="filter-dropdown-wrapper">
              <Flame size={16} className="filter-icon" />
              <select 
                className="filter-select"
                value={filterStreak}
                onChange={(e) => { setFilterStreak(e.target.value); setCurrentPage(1); }}
              >
                <option value="All Streaks">All Streaks</option>
                <option value="High Streak (10+ Days)">High Streak (10+ Days)</option>
                <option value="Low Streak (< 10 Days)">Low Streak (&lt; 10 Days)</option>
              </select>
            </div>

            <button className="btn-primary" onClick={() => alert("CSV Export Started!")}>
              <Download size={16} /> Export
            </button>
          </div>

        </div>
      </div>

      {/* TABLE CARD */}
      <div className="attendance-section glass-panel" style={{ paddingTop: '20px' }}>
        <div className="table-wrapper">
          <table className="attendance-table">
            <thead>
              <tr><th>Name</th><th>Role</th><th>Check-In Time</th><th>Status</th><th>Streak</th><th className="text-center">Action</th></tr>
            </thead>
            <tbody>
              {currentRecords.length > 0 ? (
                currentRecords.map((row) => (
                  <tr key={row.id}>
                    <td><div className="member-info"><img src={row.img} alt={row.name} className="avatar" /><span>{row.name}</span></div></td>
                    <td><span className={`role-badge ${row.role.toLowerCase()}`}>{row.role}</span></td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: row.status === 'Absent' ? '#889288' : '#fff' }}>
                          {row.time}
                        </span>
                        <span style={{ fontSize: '11px', color: '#889288' }}>{row.date}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${row.status === 'Absent' ? 'absent-badge' : ''}`}>
                        {row.status === 'Absent' ? <ShieldAlert size={14} /> : <CheckCircle size={14} />}
                        {row.status}
                      </span>
                    </td>
                    <td><div className="streak-cell"><Flame size={16} className="flame-icon" /> {row.streak}</div></td>
                    <td className="text-center"><ActionMenu row={row} /></td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="text-center text-muted" style={{ padding: "40px" }}>No records found for selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination-wrapper">
            <button className="btn-secondary page-arrow-btn" onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>
              <ChevronLeft size={20} />
            </button>
            <div className="page-indicator">Page <span>{currentPage}</span> of {totalPages}</div>
            <button className="btn-secondary page-arrow-btn" onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}>
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;