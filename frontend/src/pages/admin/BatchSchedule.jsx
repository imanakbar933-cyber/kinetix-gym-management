import React, { useState } from "react";
import {
  Plus, Search, Calendar, Users, Activity, Flame,
  LayoutGrid, ChevronLeft, ChevronRight, User, X,
  Trash2, ArrowLeft, Save, UserPlus, CheckCircle2, Clock
} from "lucide-react";
import "./BatchSchedule.css";

const initialScheduleData = [
  {
    day: "MON",
    date: 13,
    classes: [
      {
        id: 1,
        time: "06:00 AM",
        title: "Power Yoga",
        trainer: "Ayesha Siddiqui",
        type: "Yoga",
        duration: "60 min",
        booked: 18,
        capacity: 20,
        color: "orange",
        members: ["Sara Ahmed", "Hina Tariq", "Mahnoor Ali"]
      },
      {
        id: 2,
        time: "08:00 AM",
        title: "HIIT Inferno",
        trainer: "Hamza Sheikh",
        type: "HIIT",
        duration: "45 min",
        booked: 15,
        capacity: 20,
        color: "orange",
        members: ["Usman Raza", "Bilal Khan"]
      }
    ]
  },
  {
    day: "TUE",
    date: 14,
    classes: [
      {
        id: 3,
        time: "07:00 AM",
        title: "Spin Cycling",
        trainer: "Zainab Fatima",
        type: "Cardio",
        duration: "50 min",
        booked: 15,
        capacity: 20,
        color: "green",
        members: ["Ayesha Khan", "Zohaib Malik"]
      },
      {
        id: 4,
        time: "05:30 PM",
        title: "Cardio Dance",
        trainer: "Sana Malik",
        type: "Zumba",
        duration: "60 min",
        booked: 22,
        capacity: 25,
        color: "orange",
        members: ["Nida Yasir", "Fatima Noor"]
      }
    ]
  },
  {
    day: "WED",
    date: 15,
    classes: [
      {
        id: 5,
        time: "06:30 AM",
        title: "Vinyasa Flow",
        trainer: "Ayesha Siddiqui",
        type: "Yoga",
        duration: "60 min",
        booked: 10,
        capacity: 20,
        color: "green",
        members: ["Kiran Shah"]
      },
      {
        id: 6,
        time: "07:30 AM",
        title: "Strength & Conditioning",
        trainer: "Bilal Ahmed",
        type: "Strength",
        duration: "60 min",
        booked: 20,
        capacity: 20,
        color: "green",
        members: ["Hamza Ali", "Daniyal Butt"]
      }
    ]
  },
  {
    day: "THU",
    date: 16,
    classes: [
      {
        id: 7,
        time: "08:00 AM",
        title: "Endurance Ride",
        trainer: "Usman Ghani",
        type: "Cardio",
        duration: "50 min",
        booked: 18,
        capacity: 20,
        color: "orange",
        members: ["Faisal Iqbal"]
      },
      {
        id: 8,
        time: "06:30 PM",
        title: "Zumba Fitness",
        trainer: "Sana Malik",
        type: "Zumba",
        duration: "60 min",
        booked: 25,
        capacity: 25,
        color: "orange",
        members: ["Amna Tariq", "Sadia Malik"]
      }
    ]
  },
  {
    day: "FRI",
    date: 17,
    classes: [
      {
        id: 9,
        time: "06:00 AM",
        title: "Sunrise Yoga",
        trainer: "Ayesha Siddiqui",
        type: "Yoga",
        duration: "60 min",
        booked: 16,
        capacity: 20,
        color: "orange",
        members: ["Rabia Khan"]
      },
      {
        id: 10,
        time: "05:00 PM",
        title: "Fat Burn HIIT",
        trainer: "Hamza Sheikh",
        type: "HIIT",
        duration: "45 min",
        booked: 20,
        capacity: 20,
        color: "orange",
        members: ["Taimoor Hassan"]
      }
    ]
  },
  {
    day: "SAT",
    date: 18,
    classes: [
      {
        id: 11,
        time: "09:00 AM",
        title: "Weekend Mobility",
        trainer: "Ayesha Siddiqui",
        type: "Yoga",
        duration: "75 min",
        booked: 12,
        capacity: 25,
        color: "green",
        members: ["Zainab Ali"]
      },
      {
        id: 12,
        time: "10:30 AM",
        title: "Bootcamp HIIT",
        trainer: "Ali Khan",
        type: "HIIT",
        duration: "60 min",
        booked: 24,
        capacity: 25,
        color: "orange",
        members: ["Kamran Akmal"]
      }
    ]
  }
];

const categories = ["All", "Yoga", "HIIT", "Strength", "Cardio", "Zumba"];

const emptyClass = {
  title: "",
  trainer: "",
  type: "Yoga",
  time: "",
  duration: "60 min",
  capacity: 20,
  day: "MON"
};

const BatchSchedule = () => {
  const [scheduleData, setScheduleData] = useState(initialScheduleData);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Add Class Screen State
  const [showAddScreen, setShowAddScreen] = useState(false);
  const [newClass, setNewClass] = useState(emptyClass);

  // Book Member Separate Screen State
  const [bookingTarget, setBookingTarget] = useState(null); // { dayName, classId }
  const [memberName, setMemberName] = useState("");
  const [memberPhone, setMemberPhone] = useState("");

  const [currentWeekStart, setCurrentWeekStart] = useState(
    new Date(2026, 6, 13)
  );

  const handleDeleteClass = (dayName, classId) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      const updatedSchedule = scheduleData.map(day => {
        if (day.day === dayName) {
          return {
            ...day,
            classes: day.classes.filter(c => c.id !== classId)
          };
        }
        return day;
      });
      setScheduleData(updatedSchedule);
    }
  };

  const openAddScreen = () => {
    setNewClass(emptyClass);
    setBookingTarget(null);
    setShowAddScreen(true);
  };

  const handleBack = () => {
    setShowAddScreen(false);
    setNewClass(emptyClass);
  };

  const handleAddClass = (e) => {
    e.preventDefault();

    const updatedSchedule = scheduleData.map(day => {
      if (day.day === newClass.day) {
        return {
          ...day,
          classes: [
            ...day.classes,
            {
              ...newClass,
              id: Date.now(),
              booked: 0,
              capacity: Number(newClass.capacity),
              color: "green",
              members: []
            }
          ]
        };
      }
      return day;
    });

    setScheduleData(updatedSchedule);
    setShowAddScreen(false);
    setNewClass(emptyClass);
  };

  // ================= BOOK MEMBER SCREEN HANDLERS =================
  const openBookingScreen = (dayName, classId) => {
    setShowAddScreen(false);
    setBookingTarget({ dayName, classId });
    setMemberName("");
    setMemberPhone("");
  };

  const closeBookingScreen = () => {
    setBookingTarget(null);
    setMemberName("");
    setMemberPhone("");
  };

  const selectedBookingClass = bookingTarget
    ? scheduleData
        .find(d => d.day === bookingTarget.dayName)
        ?.classes.find(c => c.id === bookingTarget.classId)
    : null;

  const handleBookMember = (e) => {
    e.preventDefault();
    if (!bookingTarget || !memberName.trim()) return;

    const entryLabel = memberPhone.trim()
      ? `${memberName.trim()} (${memberPhone.trim()})`
      : memberName.trim();

    setScheduleData(prev =>
      prev.map(day => {
        if (day.day !== bookingTarget.dayName) return day;
        return {
          ...day,
          classes: day.classes.map(cls => {
            if (cls.id !== bookingTarget.classId) return cls;
            if (cls.booked >= cls.capacity) return cls;
            const nextBooked = cls.booked + 1;
            return {
              ...cls,
              booked: nextBooked,
              color: nextBooked / cls.capacity >= 0.75 ? "orange" : "green",
              members: [...(cls.members || []), entryLabel]
            };
          })
        };
      })
    );

    setMemberName("");
    setMemberPhone("");
  };

  const handleRemoveBookedMember = (memberIndex) => {
    if (!bookingTarget) return;

    setScheduleData(prev =>
      prev.map(day => {
        if (day.day !== bookingTarget.dayName) return day;
        return {
          ...day,
          classes: day.classes.map(cls => {
            if (cls.id !== bookingTarget.classId) return cls;
            const nextBooked = Math.max(cls.booked - 1, 0);
            return {
              ...cls,
              booked: nextBooked,
              color: nextBooked / cls.capacity >= 0.75 ? "orange" : "green",
              members: (cls.members || []).filter((_, idx) => idx !== memberIndex)
            };
          })
        };
      })
    );
  };

  // ================= WEEK NAVIGATION =================
  const handlePrevWeek = () => {
    const prev = new Date(currentWeekStart);
    prev.setDate(prev.getDate() - 7);
    setCurrentWeekStart(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(currentWeekStart);
    next.setDate(next.getDate() + 7);
    setCurrentWeekStart(next);
  };

  const handleToday = () => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    setCurrentWeekStart(new Date(today.setDate(diff)));
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
  };

  const getWeekRange = () => {
    const end = new Date(currentWeekStart);
    end.setDate(end.getDate() + 6);
    return `${formatDate(currentWeekStart)} – ${formatDate(end)}, ${currentWeekStart.getFullYear()}`;
  };

  const updatedScheduleWithDates = scheduleData.map((day, index) => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + index);
    return {
      ...day,
      date: newDate.getDate(),
      fullMonth: formatDate(newDate)
    };
  });

  const filteredSchedule = updatedScheduleWithDates.map(day => ({
    ...day,
    classes: day.classes.filter(cls => {
      const matchesCategory =
        activeCategory === "All" || cls.type === activeCategory;
      const matchesSearch =
        cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.trainer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
  }));

  // ================= 1. BOOK MEMBER SEPARATE FULL SCREEN =================

  if (selectedBookingClass) {
    const isFull = selectedBookingClass.booked >= selectedBookingClass.capacity;
    const seatsLeft = Math.max(
      selectedBookingClass.capacity - selectedBookingClass.booked,
      0
    );
    const fillPct = Math.min(
      (selectedBookingClass.booked / selectedBookingClass.capacity) * 100,
      100
    );

    return (
      <div className="schedule-container add-class-page">
        <div className="add-screen-header">
          <button
            type="button"
            className="back-screen-btn btn-3d-dark"
            onClick={closeBookingScreen}
          >
            <ArrowLeft size={18} />
            Back to Schedule
          </button>

          <div className="add-screen-heading">
            <h1>Book Member in Class</h1>
            <p>
              Enroll gym members into <strong>{selectedBookingClass.title}</strong> ({bookingTarget.dayName} · {selectedBookingClass.time}).
            </p>
          </div>
        </div>

        {/* Class Summary Strip */}
        <div className="booking-summary-card">
          <div className="booking-summary-info">
            <span className="day-name">{bookingTarget.dayName}</span>
            <div>
              <h2>{selectedBookingClass.title}</h2>
              <p>
                <User size={14} /> Trainer: <strong>{selectedBookingClass.trainer}</strong> ·{" "}
                <Clock size={14} /> {selectedBookingClass.time} ({selectedBookingClass.duration}) ·{" "}
                <Activity size={14} className="gold-icon" /> {selectedBookingClass.type}
              </p>
            </div>
          </div>

          <div className="booking-summary-seats">
            <div className="capacity-top">
              <span className="booked-text">
                {selectedBookingClass.booked}/{selectedBookingClass.capacity} Seats Filled
              </span>
              <span className={`status-text ${isFull ? "is-full" : ""}`}>
                {isFull ? "Class Full" : `${seatsLeft} Seats Left`}
              </span>
            </div>
            <div className="class-progress">
              <div
                className={`progress-fill ${selectedBookingClass.color}`}
                style={{ width: `${fillPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Enroll Form Card */}
        <div className="add-screen-card" style={{ marginBottom: "22px" }}>
          <div className="add-screen-card-heading">
            <div>
              <h2>Enroll New Member</h2>
              <p>
                {isFull
                  ? "All seats are currently booked. Remove a member below to free a seat."
                  : "Enter member name and optional phone/ID to reserve a spot."}
              </p>
            </div>
            <div className="add-screen-icon">
              <UserPlus size={24} />
            </div>
          </div>

          {!isFull ? (
            <form onSubmit={handleBookMember} className="add-class-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Member Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Bilal Tariq"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Member ID / Phone (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. #M-104 or 0300-1234567"
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="add-screen-actions">
                <button
                  type="button"
                  className="btn-outline btn-3d-dark"
                  onClick={closeBookingScreen}
                >
                  Done
                </button>

                <button type="submit" className="btn-primary btn-3d">
                  <UserPlus size={17} />
                  Confirm Booking
                </button>
              </div>
            </form>
          ) : (
            <div className="full-class-notice">
              This class has reached its maximum capacity of{" "}
              <strong>{selectedBookingClass.capacity}</strong> members.
            </div>
          )}
        </div>

        {/* Enrolled Members List Card */}
        <div className="add-screen-card">
          <div className="add-screen-card-heading">
            <div>
              <h2>Enrolled Members ({(selectedBookingClass.members || []).length})</h2>
              <p>Members added in this session for {selectedBookingClass.title}.</p>
            </div>
            <div className="add-screen-icon">
              <Users size={24} />
            </div>
          </div>

          {(selectedBookingClass.members || []).length === 0 ? (
            <p className="no-enrolled-text">No members enrolled yet.</p>
          ) : (
            <div className="enrolled-screen-list">
              {selectedBookingClass.members.map((mem, idx) => (
                <div className="enrolled-screen-row" key={idx}>
                  <div className="enrolled-member-left">
                    <span className="enrolled-index">#{idx + 1}</span>
                    <CheckCircle2 size={16} className="gold-icon" />
                    <span className="enrolled-member-name">{mem}</span>
                  </div>

                  <button
                    type="button"
                    className="row-delete-btn"
                    onClick={() => handleRemoveBookedMember(idx)}
                    title="Remove Member"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= 2. ADD CLASS SEPARATE FULL SCREEN =================

  if (showAddScreen) {
    return (
      <div className="schedule-container add-class-page">
        <div className="add-screen-header">
          <button
            type="button"
            className="back-screen-btn btn-3d-dark"
            onClick={handleBack}
          >
            <ArrowLeft size={18} />
            Back to Schedule
          </button>

          <div className="add-screen-heading">
            <h1>Add New Class</h1>
            <p>Create and schedule a new gym class for your members.</p>
          </div>
        </div>

        <div className="add-screen-card">
          <div className="add-screen-card-heading">
            <div>
              <h2>Class Information</h2>
              <p>Enter the details of your new fitness class.</p>
            </div>
            <div className="add-screen-icon">
              <Activity size={25} />
            </div>
          </div>

          <form onSubmit={handleAddClass} className="add-class-form">
            <div className="form-row">
              <div className="form-group">
                <label>Class Title *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Morning Yoga"
                  value={newClass.title}
                  onChange={(e) =>
                    setNewClass({ ...newClass, title: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Trainer Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Ali Khan"
                  value={newClass.trainer}
                  onChange={(e) =>
                    setNewClass({ ...newClass, trainer: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Class Time *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. 06:00 AM"
                  value={newClass.time}
                  onChange={(e) =>
                    setNewClass({ ...newClass, time: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Day *</label>
                <select
                  value={newClass.day}
                  onChange={(e) =>
                    setNewClass({ ...newClass, day: e.target.value })
                  }
                >
                  {scheduleData.map(day => (
                    <option key={day.day} value={day.day}>
                      {day.day}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={newClass.type}
                  onChange={(e) =>
                    setNewClass({ ...newClass, type: e.target.value })
                  }
                >
                  {categories.filter(c => c !== "All").map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Duration</label>
                <select
                  value={newClass.duration}
                  onChange={(e) =>
                    setNewClass({ ...newClass, duration: e.target.value })
                  }
                >
                  <option>30 min</option>
                  <option>45 min</option>
                  <option>50 min</option>
                  <option>60 min</option>
                  <option>75 min</option>
                  <option>90 min</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Maximum Capacity *</label>
                <input
                  required
                  type="number"
                  min="1"
                  value={newClass.capacity}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      capacity: e.target.value
                    })
                  }
                />
              </div>
            </div>

            <div className="add-screen-actions">
              <button
                type="button"
                className="btn-outline btn-3d-dark"
                onClick={handleBack}
              >
                Cancel
              </button>

              <button type="submit" className="btn-primary btn-3d">
                <Save size={17} />
                Save Class
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ================= 3. MAIN SCHEDULE SCREEN =================

  return (
    <div className="schedule-container">
      <div className="schedule-header">
        <div className="schedule-title-left">
          <h1>Class Schedule</h1>
          <p>Manage your weekly gym classes and trainers.</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn-primary btn-3d"
            onClick={openAddScreen}
          >
            <Plus size={16} /> Add Class
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card hover-gold">
          <div className="stat-icon gold"><Calendar size={24} /></div>
          <div>
            <h2>{scheduleData.reduce((acc, day) => acc + day.classes.length, 0)}</h2>
            <p>CLASSES / WEEK</p>
          </div>
        </div>

        <div className="stat-card hover-gold">
          <div className="stat-icon gold"><Users size={24} /></div>
          <div>
            <h2>{scheduleData.reduce((acc, day) => acc + day.classes.reduce((sum, c) => sum + c.booked, 0), 0)}</h2>
            <p>TOTAL BOOKED</p>
          </div>
        </div>

        <div className="stat-card hover-gold">
          <div className="stat-icon gold"><Activity size={24} /></div>
          <div>
            <h2>77%</h2>
            <p>AVG FILL RATE</p>
          </div>
        </div>

        <div className="stat-card hover-gold">
          <div className="stat-icon gold"><Flame size={24} /></div>
          <div>
            <h2>{scheduleData.reduce((acc, day) => acc + day.classes.filter(c => c.booked >= c.capacity).length, 0)}</h2>
            <p>FULL / WAITLIST</p>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              className={`cat-tab btn-3d-dark ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === "All" && <LayoutGrid size={16} />}
              {cat}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={18} className="search-icon" />

          <input
            type="text"
            placeholder="Search class or trainer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchTerm("")}
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="calendar-wrapper">
        <div className="calendar-top-bar">
          <div className="week-label">
            <span className="gold-bar"></span>
            <h3>This Week · {getWeekRange()}</h3>
          </div>

          <div className="calendar-nav">
            <button
              type="button"
              className="nav-btn btn-3d-dark"
              onClick={handlePrevWeek}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              className="today-btn btn-3d-dark"
              onClick={handleToday}
            >
              Today
            </button>

            <button
              type="button"
              className="nav-btn btn-3d-dark"
              onClick={handleNextWeek}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="schedule-rows-list">
          {filteredSchedule.map(day => (
            <div className="day-schedule-block" key={day.day}>
              <div className="day-strip">
                <div className="day-badge">
                  <span className="day-name">{day.day}</span>
                  <span className="day-date">{day.date}</span>
                </div>
                <span className="day-full-label">
                  {day.fullMonth} · {day.classes.length}{" "}
                  {day.classes.length === 1 ? "Class" : "Classes"}
                </span>
              </div>

              <div className="class-rows-container">
                {day.classes.map(cls => {
                  const pct = Math.min((cls.booked / cls.capacity) * 100, 100);
                  const isFull = cls.booked >= cls.capacity;

                  return (
                    <div className="class-row-item" key={cls.id}>
                      <div className="row-col-time">
                        <span className="class-time">{cls.time}</span>
                        <span className="class-duration-sub">{cls.duration}</span>
                      </div>

                      <div className="row-col-main">
                        <h4 className="class-title">{cls.title}</h4>
                        <div className="class-trainer">
                          <User size={15} /> {cls.trainer}
                        </div>
                      </div>

                      <div className="row-col-type">
                        <span className="type-pill">
                          <Activity size={14} className="gold-icon" />
                          {cls.type}
                        </span>
                      </div>

                      <div className="row-col-capacity">
                        <div className="capacity-top">
                          <span className="booked-text">
                            {cls.booked}/{cls.capacity} Seats
                          </span>
                          <span className={`status-text ${isFull ? "is-full" : ""}`}>
                            {isFull ? "Full" : "Open"}
                          </span>
                        </div>
                        <div className="class-progress">
                          <div
                            className={`progress-fill ${cls.color}`}
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="row-col-action">
                        <button
                          type="button"
                          className={`book-member-btn ${isFull ? "is-full" : ""}`}
                          onClick={() => openBookingScreen(day.day, cls.id)}
                        >
                          <UserPlus size={15} />
                          {isFull ? "View / Full" : "Book Member"}
                        </button>

                        <button
                          type="button"
                          className="row-delete-btn"
                          onClick={() => handleDeleteClass(day.day, cls.id)}
                          title="Delete Class"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {day.classes.length === 0 && (
                  <p className="no-classes">No classes found for {day.day}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BatchSchedule;