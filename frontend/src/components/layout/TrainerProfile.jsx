
import React, { useState } from "react";
import {
  User, Mail, Phone, CalendarDays, Award, Dumbbell,
  Users, Clock, ShieldCheck, Utensils, Flame, Beef,
  Droplets, Wheat, X, Activity, Briefcase, BadgeCheck,
  ChevronRight, Edit3, Save, ArrowLeft, ClipboardCheck,
  CheckCircle2, XCircle, Clock3, TrendingUp
} from "lucide-react";
import "./TrainerProfile.css";

const defaultTrainer = {
  name: "Alex Morgan",
  role: "Senior Fitness Trainer",
  email: "alex@kinetix.com",
  phone: "+92 300 1234567",
  experience: "6 Years",
  specialization: "Strength & Weight Training",
  certification: "Certified Personal Trainer",
  joiningDate: "12 January 2023",
  availability: "Monday - Saturday",
  workingHours: "08:00 AM - 06:00 PM",
  membership: "Professional",
  startDate: "01 January 2026",
  expiryDate: "31 December 2026",
  status: "Active",
  image: ""
};

const defaultMembers = [
  {
    id: 1,
    name: "Enaya",
    email: "enaya@gmail.com",
    membership: "Premium",
    expiry: "25 December 2026",
    goal: "Weight Loss",
    diet: {
      name: "Weight Loss Diet",
      calories: 1800,
      protein: 120,
      carbs: 180,
      fats: 55,
      water: "3 Litres",
      meals: [
        { time: "Breakfast", food: "2 Boiled Eggs, Oats and Green Tea" },
        { time: "Lunch", food: "Grilled Chicken, Brown Rice and Salad" },
        { time: "Snack", food: "Apple and Almonds" },
        { time: "Dinner", food: "Grilled Fish and Steamed Vegetables" }
      ]
    }
  },
  {
    id: 2,
    name: "Sarah Ahmed",
    email: "sarah@gmail.com",
    membership: "VIP",
    expiry: "15 January 2027",
    goal: "Muscle Gain",
    diet: {
      name: "Muscle Building Diet",
      calories: 2500,
      protein: 160,
      carbs: 280,
      fats: 75,
      water: "4 Litres",
      meals: [
        { time: "Breakfast", food: "Eggs, Whole Wheat Toast and Milk" },
        { time: "Lunch", food: "Chicken, Rice and Vegetables" },
        { time: "Snack", food: "Protein Shake and Banana" },
        { time: "Dinner", food: "Fish, Sweet Potato and Salad" }
      ]
    }
  },
  {
    id: 3,
    name: "Muneeba",
    email: "muneeba@gmail.com",
    membership: "Basic",
    expiry: "10 February 2027",
    goal: "Fitness Maintenance",
    diet: {
      name: "Balanced Fitness Diet",
      calories: 2000,
      protein: 100,
      carbs: 220,
      fats: 65,
      water: "3 Litres",
      meals: [
        { time: "Breakfast", food: "Oatmeal, Milk and Banana" },
        { time: "Lunch", food: "Chicken Salad and Brown Rice" },
        { time: "Snack", food: "Yogurt and Nuts" },
        { time: "Dinner", food: "Grilled Chicken and Vegetables" }
      ]
    }
  }
];

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString().split("T")[0];
}

function getDateBefore(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString().split("T")[0];
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

// Demo attendance records.
// Later admin dashboard can update this same structure.
function createDemoAttendance() {
  const statuses = [
    "Present",
    "Present",
    "Late",
    "Present",
    "Present",
    "Absent",
    "Present"
  ];

  const trainer = {};
  statuses.forEach((status, index) => {
    trainer[getDateBefore(index)] = status;
  });

  const members = {
    1: {},
    2: {},
    3: {}
  };

  const memberStatuses = {
    1: ["Present", "Present", "Absent", "Present", "Late", "Present", "Present"],
    2: ["Present", "Late", "Present", "Present", "Present", "Absent", "Present"],
    3: ["Absent", "Present", "Present", "Late", "Present", "Present", "Present"]
  };

  Object.entries(memberStatuses).forEach(([memberId, records]) => {
    records.forEach((status, index) => {
      members[memberId][getDateBefore(index)] = status;
    });
  });

  return { trainer, members };
}

function calculateAttendance(records = {}) {
  const values = Object.values(records);
  const present = values.filter(status => status === "Present").length;
  const absent = values.filter(status => status === "Absent").length;
  const late = values.filter(status => status === "Late").length;
  const total = values.length;
  const percentage = total
    ? Math.round(((present + late) / total) * 100)
    : 0;

  const sortedDates = Object.keys(records).sort((a, b) => b.localeCompare(a));

  let streak = 0;
  let expectedDate = getToday();

  for (const date of sortedDates) {
    if (date !== expectedDate) break;

    const status = records[date];
    if (status !== "Present" && status !== "Late") break;

    streak++;

    const previous = new Date(`${expectedDate}T12:00:00`);
    previous.setDate(previous.getDate() - 1);

    const offset = previous.getTimezoneOffset();
    expectedDate = new Date(previous.getTime() - offset * 60000)
      .toISOString().split("T")[0];
  }

  return { present, absent, late, total, percentage, streak };
}

function formatDate(dateString) {
  if (!dateString) return "-";

  return new Date(`${dateString}T12:00:00`).toLocaleDateString(
    "en-GB",
    { day: "2-digit", month: "short", year: "numeric" }
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`tp-attendance-status ${status?.toLowerCase() || "not-marked"}`}>
      {status || "Not Marked"}
    </span>
  );
}

function AttendanceSummary({ records }) {
  const stats = calculateAttendance(records);

  return (
    <>
      <div className="tp-attendance-stats">
        <div className="tp-attendance-stat present">
          <CheckCircle2 />
          <div>
            <strong>{stats.present}</strong>
            <span>Present Days</span>
          </div>
        </div>

        <div className="tp-attendance-stat absent">
          <XCircle />
          <div>
            <strong>{stats.absent}</strong>
            <span>Absent Days</span>
          </div>
        </div>

        <div className="tp-attendance-stat late">
          <Clock3 />
          <div>
            <strong>{stats.late}</strong>
            <span>Late Days</span>
          </div>
        </div>

        <div className="tp-attendance-stat unmarked">
          <TrendingUp />
          <div>
            <strong>{stats.percentage}%</strong>
            <span>Attendance</span>
          </div>
        </div>
      </div>

      <div className="tp-attendance-extra-stats">
        <div>
          <span>Current Streak</span>
          <strong>{stats.streak} Days</strong>
        </div>
        <div>
          <span>Total Recorded Days</span>
          <strong>{stats.total} Days</strong>
        </div>
      </div>
    </>
  );
}

function AttendanceHistory({ records }) {
  const entries = Object.entries(records || {})
    .sort(([a], [b]) => b.localeCompare(a));

  if (!entries.length) {
    return (
      <p className="tp-empty-attendance">
        No attendance records available yet.
      </p>
    );
  }

  return (
    <div className="tp-own-history-list">
      {entries.map(([date, status]) => (
        <div className="tp-own-history-row" key={date}>
          <div>
            <CalendarDays size={18} />
            <strong>{formatDate(date)}</strong>
          </div>
          <StatusBadge status={status} />
        </div>
      ))}
    </div>
  );
}

export default function TrainerProfile() {
  const [trainer, setTrainer] = useState(() =>
    readStorage("kinetix-trainer-profile", defaultTrainer)
  );

  const [members, setMembers] = useState(() =>
    readStorage("kinetix-trainer-members", defaultMembers)
  );

  const [activeTab, setActiveTab] = useState("members");
  const [selectedDiet, setSelectedDiet] = useState(null);

  const [editProfile, setEditProfile] = useState(false);
  const [editForm, setEditForm] = useState(trainer);

  const [editDiet, setEditDiet] = useState(null);
  const [dietForm, setDietForm] = useState(null);

  const attendanceFallback = createDemoAttendance();

  const [attendanceRecords] = useState(() =>
    readStorage("kinetix-trainer-attendance-records", attendanceFallback)
  );

  const assignedMembers = Array.isArray(members) ? members : [];

  const trainerRecords = attendanceRecords?.trainer || {};
  const memberRecords = attendanceRecords?.members || {};

  // PROFILE FUNCTIONS

  const handleEdit = () => {
    setEditForm({ ...trainer });
    setEditProfile(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!editForm.name.trim() || !editForm.email.trim()) {
      alert("Name and email are required.");
      return;
    }

    try {
      localStorage.setItem(
        "kinetix-trainer-profile",
        JSON.stringify(editForm)
      );
      setTrainer({ ...editForm });
      setEditProfile(false);
    } catch {
      alert("Unable to save profile.");
    }
  };

  // DIET EDIT SCREEN

  const handleEditDiet = (member) => {
    setDietForm({
      name: member.diet?.name || "",
      calories: member.diet?.calories ?? "",
      protein: member.diet?.protein ?? "",
      carbs: member.diet?.carbs ?? "",
      fats: member.diet?.fats ?? "",
      water: member.diet?.water || "",
      meals: member.diet?.meals
        ? member.diet.meals.map(meal => ({ ...meal }))
        : [
            { time: "Breakfast", food: "" },
            { time: "Lunch", food: "" },
            { time: "Snack", food: "" },
            { time: "Dinner", food: "" }
          ]
    });

    setEditDiet(member.id);
  };

  const handleDietChange = (e) => {
    const { name, value } = e.target;
    setDietForm(prev => ({ ...prev, [name]: value }));
  };

  const handleMealChange = (index, value) => {
    setDietForm(prev => ({
      ...prev,
      meals: prev.meals.map((meal, i) =>
        i === index ? { ...meal, food: value } : meal
      )
    }));
  };

  const handleSaveDiet = () => {
    if (!dietForm.name.trim()) {
      alert("Please enter diet plan name.");
      return;
    }

    const updatedMembers = assignedMembers.map(member =>
      member.id === editDiet
        ? { ...member, diet: { ...dietForm } }
        : member
    );

    try {
      localStorage.setItem(
        "kinetix-trainer-members",
        JSON.stringify(updatedMembers)
      );

      setMembers(updatedMembers);
      setEditDiet(null);
      setDietForm(null);
    } catch {
      alert("Unable to save diet plan.");
    }
  };

  // EDIT PROFILE SCREEN

  if (editProfile) {
    return (
      <div className="tp-page">
        <div className="tp-edit-screen">
          <div className="tp-edit-screen-top">
            <button
              className="tp-back-btn"
              onClick={() => setEditProfile(false)}
            >
              <ArrowLeft size={19} />
              Back to Profile
            </button>
            <span className="tp-tag">KINETIX FITNESS CLUB</span>
          </div>

          <div className="tp-edit-screen-heading">
            <div>
              <small>TRAINER SETTINGS</small>
              <h1>Edit My Profile</h1>
              <p>Update your personal and professional information</p>
            </div>
          </div>

          <div className="tp-edit-screen-card">
            <div className="tp-edit-section-title">
              <h2>Personal & Professional Details</h2>
              <p>Update your trainer account information below.</p>
            </div>

            <div className="tp-edit-grid">
              {[
                ["Full Name", "name"],
                ["Email Address", "email"],
                ["Phone Number", "phone"],
                ["Designation", "role"],
                ["Specialization", "specialization"],
                ["Experience", "experience"],
                ["Certification", "certification"],
                ["Working Hours", "workingHours"],
                ["Availability", "availability"],
                ["Profile Image URL", "image"]
              ].map(([label, name]) => (
                <label
                  className={name === "image" ? "tp-full-width" : ""}
                  key={name}
                >
                  {label}
                  <input
                    name={name}
                    type={name === "email" ? "email" : "text"}
                    value={editForm[name] || ""}
                    onChange={handleChange}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </label>
              ))}
            </div>

            <div className="tp-edit-screen-actions">
              <button
                className="tp-cancel-btn"
                onClick={() => setEditProfile(false)}
              >
                Cancel
              </button>
              <button className="tp-save-btn" onClick={handleSave}>
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EDIT DIET SCREEN

  if (editDiet !== null && dietForm) {
    const editingMember = assignedMembers.find(
      member => member.id === editDiet
    );

    return (
      <div className="tp-page">
        <div className="tp-edit-screen">
          <div className="tp-edit-screen-top">
            <button
              className="tp-back-btn"
              onClick={() => {
                setEditDiet(null);
                setDietForm(null);
              }}
            >
              <ArrowLeft size={19} />
              Back to Members
            </button>
            <span className="tp-tag">KINETIX FITNESS CLUB</span>
          </div>

          <div className="tp-edit-screen-heading">
            <div>
              <small>MEMBER NUTRITION</small>
              <h1>Edit Assigned Diet Plan</h1>
              <p>Update diet plan for {editingMember?.name}</p>
            </div>
          </div>

          <div className="tp-edit-screen-card">
            <div className="tp-edit-section-title">
              <h2>Diet Plan Information</h2>
              <p>Manage calories, nutrients and daily meal schedule.</p>
            </div>

            <div className="tp-edit-grid">
              <label className="tp-full-width">
                Diet Plan Name
                <input
                  name="name"
                  value={dietForm.name}
                  onChange={handleDietChange}
                  placeholder="Enter diet plan name"
                />
              </label>

              <label>
                Daily Calories (kcal)
                <input
                  type="number"
                  min="0"
                  name="calories"
                  value={dietForm.calories}
                  onChange={handleDietChange}
                />
              </label>

              <label>
                Protein (grams)
                <input
                  type="number"
                  min="0"
                  name="protein"
                  value={dietForm.protein}
                  onChange={handleDietChange}
                />
              </label>

              <label>
                Carbohydrates (grams)
                <input
                  type="number"
                  min="0"
                  name="carbs"
                  value={dietForm.carbs}
                  onChange={handleDietChange}
                />
              </label>

              <label>
                Fats (grams)
                <input
                  type="number"
                  min="0"
                  name="fats"
                  value={dietForm.fats}
                  onChange={handleDietChange}
                />
              </label>

              <label className="tp-full-width">
                Daily Water Intake
                <input
                  name="water"
                  value={dietForm.water}
                  onChange={handleDietChange}
                  placeholder="e.g. 3 Litres"
                />
              </label>
            </div>

            <h3 className="tp-meal-heading">Daily Meal Schedule</h3>

            <div className="tp-edit-meals">
              {dietForm.meals.map((meal, index) => (
                <div className="tp-edit-meal" key={index}>
                  <label>
                    {meal.time}
                    <textarea
                      value={meal.food}
                      onChange={e =>
                        handleMealChange(index, e.target.value)
                      }
                      placeholder={`Enter ${meal.time} details`}
                      rows={3}
                    />
                  </label>
                </div>
              ))}
            </div>

            <div className="tp-edit-screen-actions">
              <button
                className="tp-cancel-btn"
                onClick={() => {
                  setEditDiet(null);
                  setDietForm(null);
                }}
              >
                Cancel
              </button>
              <button className="tp-save-btn" onClick={handleSaveDiet}>
                <Save size={18} />
                Save Diet Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tp-page">

      {/* HEADER */}

      <div className="tp-heading">
        <div>
          <span className="tp-tag">KINETIX FITNESS CLUB</span>
          <h1>Trainer Profile</h1>
          <p>Manage your professional information and members</p>
        </div>

        <span className="tp-status">
          <span /> {trainer.status}
        </span>
      </div>

      {/* PROFILE */}

      <div className="tp-profile">
        <div className="tp-avatar">
          {trainer.image ? (
            <img src={trainer.image} alt="Trainer" />
          ) : (
            <User size={65} />
          )}
        </div>

        <div className="tp-main-info">
          <h2>{trainer.name}</h2>
          <p>{trainer.role}</p>
          <span className="tp-specialization">
            <Dumbbell size={16} />
            {trainer.specialization}
          </span>
        </div>

        <div className="tp-profile-actions">
          <div className="tp-profile-badge">
            <BadgeCheck size={19} />
            Verified Trainer
          </div>
          <button className="tp-edit-btn" onClick={handleEdit}>
            <Edit3 size={17} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* STATS */}

      <div className="tp-stats">
        <div className="tp-stat">
          <Users />
          <div>
            <h3>{assignedMembers.length}</h3>
            <p>Assigned Members</p>
          </div>
        </div>

        <div className="tp-stat">
          <Award />
          <div>
            <h3>{trainer.experience}</h3>
            <p>Experience</p>
          </div>
        </div>

        <div className="tp-stat">
          <ShieldCheck />
          <div>
            <h3>{trainer.membership}</h3>
            <p>Membership Plan</p>
          </div>
        </div>

        <div className="tp-stat">
          <CalendarDays />
          <div>
            <h3>{trainer.expiryDate}</h3>
            <p>Membership Expiry</p>
          </div>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}

      <div className="tp-section">
        <h2>Personal Information</h2>

        <div className="tp-details-grid">
          <div className="tp-detail">
            <Mail />
            <div>
              <small>Email Address</small>
              <strong>{trainer.email}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <Phone />
            <div>
              <small>Phone Number</small>
              <strong>{trainer.phone}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <Briefcase />
            <div>
              <small>Specialization</small>
              <strong>{trainer.specialization}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <Award />
            <div>
              <small>Certification</small>
              <strong>{trainer.certification}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <CalendarDays />
            <div>
              <small>Joining Date</small>
              <strong>{trainer.joiningDate}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <Clock />
            <div>
              <small>Working Hours</small>
              <strong>{trainer.workingHours}</strong>
            </div>
          </div>

          <div className="tp-detail">
            <CalendarDays />
            <div>
              <small>Availability</small>
              <strong>{trainer.availability}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* MEMBERSHIP */}

      <div className="tp-section">
        <h2>Membership Information</h2>

        <div className="tp-membership">
          <div>
            <small>Current Membership</small>
            <h3>{trainer.membership} Plan</h3>
          </div>

          <div>
            <small>Start Date</small>
            <strong>{trainer.startDate}</strong>
          </div>

          <div>
            <small>Expiry Date</small>
            <strong>{trainer.expiryDate}</strong>
          </div>

          <div>
            <small>Payment / Status</small>
            <span className="tp-status">
              <span /> {trainer.status}
            </span>
          </div>
        </div>
      </div>

      {/* MEMBERS AND ATTENDANCE */}

      <div className="tp-section tp-members-section">
        <div className="tp-members-heading">
          <div>
            <h2>My Assigned Members</h2>
            <p>Members, attendance records and assigned diet plans</p>
          </div>

          <span className="tp-count">
            {assignedMembers.length} Members
          </span>
        </div>

        <div className="tp-tabs">
          <button
            className={activeTab === "members" ? "active" : ""}
            onClick={() => setActiveTab("members")}
          >
            <Users size={17} /> Members
          </button>

          <button
            className={activeTab === "attendance" ? "active" : ""}
            onClick={() => setActiveTab("attendance")}
          >
            <ClipboardCheck size={17} /> My Attendance
          </button>

          <button
            className={activeTab === "memberAttendance" ? "active" : ""}
            onClick={() => setActiveTab("memberAttendance")}
          >
            <Users size={17} /> Members Attendance
          </button>

          <button
            className={activeTab === "diet" ? "active" : ""}
            onClick={() => setActiveTab("diet")}
          >
            <Utensils size={17} /> Assigned Diet Plans
          </button>
        </div>

        {/* MEMBERS TAB */}

        {activeTab === "members" && (
          <div className="tp-member-grid">
            {assignedMembers.map(member => (
              <div className="tp-member-card" key={member.id}>
                <div className="tp-member-top">
                  <div className="tp-member-avatar">
                    {member.name?.charAt(0) || "M"}
                  </div>
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.email}</p>
                  </div>
                </div>

                <div className="tp-member-info">
                  <div>
                    <span>Membership</span>
                    <strong>{member.membership}</strong>
                  </div>
                  <div>
                    <span>Expiry Date</span>
                    <strong>{member.expiry}</strong>
                  </div>
                  <div>
                    <span>Fitness Goal</span>
                    <strong>{member.goal}</strong>
                  </div>
                </div>

                <div className="tp-diet-preview">
                  <div className="tp-diet-title">
                    <Utensils size={19} />
                    <div>
                      <small>Assigned Diet Plan</small>
                      <strong>{member.diet?.name || "No diet assigned"}</strong>
                    </div>
                  </div>

                  {member.diet && (
                    <button
                      onClick={() => setSelectedDiet({
                        ...member.diet,
                        memberName: member.name
                      })}
                    >
                      View Diet Details
                      <ChevronRight size={17} />
                    </button>
                  )}

                  <button
                    className="tp-edit-diet-btn"
                    onClick={() => handleEditDiet(member)}
                  >
                    <Edit3 size={16} />
                    {member.diet ? "Edit Diet Plan" : "Assign Diet Plan"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TRAINER ATTENDANCE - VIEW ONLY */}

        {activeTab === "attendance" && (
          <div className="tp-attendance">
            <div className="tp-attendance-top">
              <div>
                <h3>My Attendance Overview</h3>
                <p>Your attendance record maintained by the administration.</p>
              </div>
              <span className="tp-admin-managed">
                <ShieldCheck size={17} />
                Admin Managed
              </span>
            </div>

            <AttendanceSummary records={trainerRecords} />

            <div className="tp-own-history">
              <h3>My Attendance History</h3>
              <p className="tp-attendance-subtitle">
                Date-wise attendance records
              </p>
              <AttendanceHistory records={trainerRecords} />
            </div>
          </div>
        )}

        {/* MEMBERS ATTENDANCE - VIEW ONLY */}

        {activeTab === "memberAttendance" && (
          <div className="tp-attendance">
            <div className="tp-attendance-top">
              <div>
                <h3>Assigned Members Attendance</h3>
                <p>View attendance records of your assigned members.</p>
              </div>
              <span className="tp-admin-managed">
                <ShieldCheck size={17} />
                Admin Managed
              </span>
            </div>

            {assignedMembers.length ? (
              <div className="tp-member-attendance-list">
                {assignedMembers.map(member => {
                  const records = memberRecords[member.id] || {};
                  const stats = calculateAttendance(records);

                  return (
                    <div className="tp-member-attendance-card" key={member.id}>
                      <div className="tp-member-attendance-heading">
                        <div className="tp-member-top">
                          <div className="tp-member-avatar">
                            {member.name?.charAt(0) || "M"}
                          </div>
                          <div>
                            <h3>{member.name}</h3>
                            <p>{member.email}</p>
                          </div>
                        </div>
                        <span className="tp-attendance-percentage">
                          {stats.percentage}% Attendance
                        </span>
                      </div>

                      <AttendanceSummary records={records} />

                      <div className="tp-member-history">
                        <h4>Attendance History</h4>
                        <AttendanceHistory records={records} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="tp-empty-attendance">
                No assigned members available.
              </p>
            )}
          </div>
        )}

        {/* DIET TAB */}

        {activeTab === "diet" && (
          <div className="tp-diet-table">
            {assignedMembers.map(member => (
              <div className="tp-diet-row" key={member.id}>
                <div>
                  <strong>{member.name}</strong>
                  <small>{member.goal}</small>
                </div>
                <div>
                  <strong>{member.diet?.name || "Not Assigned"}</strong>
                  <small>{member.diet?.calories || 0} kcal / day</small>
                </div>
                <button onClick={() => handleEditDiet(member)}>
                  {member.diet ? "Edit Plan" : "Assign Plan"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* VIEW DIET DETAILS */}

      {selectedDiet && (
        <div
          className="tp-modal-overlay"
          onClick={() => setSelectedDiet(null)}
        >
          <div
            className="tp-diet-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="tp-modal-heading">
              <div>
                <small>MEMBER DIET DETAILS</small>
                <h2>{selectedDiet.name}</h2>
                <p>Assigned to {selectedDiet.memberName}</p>
              </div>
              <button onClick={() => setSelectedDiet(null)}>
                <X />
              </button>
            </div>

            <div className="tp-nutrition-grid">
              <div>
                <Flame />
                <strong>{selectedDiet.calories}</strong>
                <span>Calories</span>
              </div>
              <div>
                <Beef />
                <strong>{selectedDiet.protein}g</strong>
                <span>Protein</span>
              </div>
              <div>
                <Wheat />
                <strong>{selectedDiet.carbs}g</strong>
                <span>Carbs</span>
              </div>
              <div>
                <Activity />
                <strong>{selectedDiet.fats}g</strong>
                <span>Fats</span>
              </div>
            </div>

            <div className="tp-water">
              <Droplets />
              Daily Water Intake:
              <strong>{selectedDiet.water}</strong>
            </div>

            <h3 className="tp-meal-heading">Daily Meal Schedule</h3>

            <div className="tp-meals">
              {selectedDiet.meals?.map((meal, index) => (
                <div className="tp-meal" key={index}>
                  <div className="tp-meal-number">{index + 1}</div>
                  <div>
                    <strong>{meal.time}</strong>
                    <p>{meal.food}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="tp-close-btn"
              onClick={() => setSelectedDiet(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
