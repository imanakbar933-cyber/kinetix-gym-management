
import { useEffect, useState } from "react";
import {
  Dumbbell,
  Users,
  ClipboardList,
  Activity,
  Plus,
  Pencil,
  Trash2,
  Search,
  ArrowLeft,
  X,
  Check,
  CalendarDays,
  Clock,
  Target,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

import "./WorkoutPlans.css";

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const initialWorkouts = {
  Monday: [{
    id: "monday-default",
    focus: "Chest & Triceps",
    category: "STRENGTH",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "12", rest: "90 sec" },
      { name: "Incline Dumbbell Press", sets: 3, reps: "12", rest: "60 sec" },
      { name: "Cable Fly", sets: 3, reps: "15", rest: "45 sec" },
      { name: "Tricep Pushdown", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Overhead Tricep Extension", sets: 3, reps: "12", rest: "45 sec" },
    ],
  }],

  Tuesday: [{
    id: "tuesday-default",
    focus: "Back & Biceps",
    category: "STRENGTH",
    exercises: [
      { name: "Lat Pulldown", sets: 4, reps: "12", rest: "60 sec" },
      { name: "Seated Cable Row", sets: 3, reps: "12", rest: "60 sec" },
      { name: "Barbell Row", sets: 3, reps: "10", rest: "90 sec" },
      { name: "Dumbbell Curl", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Hammer Curl", sets: 3, reps: "12", rest: "45 sec" },
    ],
  }],

  Wednesday: [{
    id: "wednesday-default",
    focus: "Legs & Glutes",
    category: "STRENGTH",
    exercises: [
      { name: "Barbell Squats", sets: 4, reps: "12", rest: "90 sec" },
      { name: "Leg Press", sets: 3, reps: "12", rest: "60 sec" },
      { name: "Leg Extension", sets: 3, reps: "15", rest: "45 sec" },
      { name: "Leg Curl", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Calf Raises", sets: 4, reps: "15", rest: "45 sec" },
    ],
  }],

  Thursday: [{
    id: "thursday-default",
    focus: "Shoulders & Abs",
    category: "STRENGTH",
    exercises: [
      { name: "Shoulder Press", sets: 4, reps: "12", rest: "60 sec" },
      { name: "Lateral Raises", sets: 3, reps: "15", rest: "45 sec" },
      { name: "Front Raises", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Plank", sets: 3, reps: "45 sec", rest: "30 sec" },
      { name: "Crunches", sets: 3, reps: "20", rest: "30 sec" },
    ],
  }],

  Friday: [{
    id: "friday-default",
    focus: "Full Body",
    category: "STRENGTH",
    exercises: [
      { name: "Deadlift", sets: 3, reps: "10", rest: "90 sec" },
      { name: "Push Ups", sets: 3, reps: "15", rest: "45 sec" },
      { name: "Goblet Squats", sets: 3, reps: "12", rest: "60 sec" },
      { name: "Dumbbell Rows", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Mountain Climbers", sets: 3, reps: "30 sec", rest: "30 sec" },
    ],
  }],

  Saturday: [{
    id: "saturday-default",
    focus: "Cardio & Conditioning",
    category: "CARDIO",
    exercises: [
      { name: "Treadmill Running", sets: 1, reps: "15 min", rest: "2 min" },
      { name: "Cycling", sets: 1, reps: "10 min", rest: "2 min" },
      { name: "Jump Rope", sets: 3, reps: "2 min", rest: "45 sec" },
      { name: "Burpees", sets: 3, reps: "12", rest: "45 sec" },
      { name: "Stretching", sets: 1, reps: "10 min", rest: "—" },
    ],
  }],

  Sunday: [{
    id: "sunday-default",
    focus: "Recovery & Rest",
    category: "RECOVERY",
    exercises: [],
  }],
};

const initialMembers = [
  { id: 1, name: "Ahmed Khan", plan: "Beginner" },
  { id: 2, name: "Ali Hassan", plan: "Intermediate" },
  { id: 3, name: "Usman Malik", plan: "Advanced" },
  { id: 4, name: "Hamza Ahmed", plan: "Beginner" },
  { id: 5, name: "Bilal Shah", plan: "Intermediate" },
];

const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const createEmptyExercise = () => ({
  name: "",
  sets: 3,
  reps: "12",
  rest: "60 sec",
});

function WorkoutPlan() {
  const [activeDay, setActiveDay] = useState("Monday");

  const [workouts, setWorkouts] = useState(() =>
    loadFromStorage("kinetix-workout-plans-v2", initialWorkouts)
  );

  const [assignments, setAssignments] = useState(() =>
    loadFromStorage("kinetix-workout-assignments-v2", [])
  );

  const [members] = useState(initialMembers);

  const [selectedPlanId, setSelectedPlanId] = useState("monday-default");

  const [view, setView] = useState("dashboard");
  const [editingPlanId, setEditingPlanId] = useState(null);

  const [selectedMember, setSelectedMember] = useState("");
  const [assignDay, setAssignDay] = useState("Monday");
  const [assignPlanId, setAssignPlanId] = useState("monday-default");
  const [search, setSearch] = useState("");

  const [newPlan, setNewPlan] = useState({
    day: "Monday",
    focus: "",
    category: "STRENGTH",
    exercises: [createEmptyExercise()],
  });

  useEffect(() => {
    localStorage.setItem(
      "kinetix-workout-plans-v2",
      JSON.stringify(workouts)
    );
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem(
      "kinetix-workout-assignments-v2",
      JSON.stringify(assignments)
    );
  }, [assignments]);

  const currentDayPlans = workouts[activeDay] || [];

  const currentWorkout =
    currentDayPlans.find((plan) => plan.id === selectedPlanId) ||
    currentDayPlans[0];

  const dayAssignments = assignments.filter(
    (item) => item.day === activeDay
  );

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPlans = weekDays.reduce(
    (total, day) => total + (workouts[day] || []).length,
    0
  );

  const trainingDays = weekDays.filter((day) =>
    (workouts[day] || []).some(
      (plan) => plan.exercises.length > 0
    )
  ).length;

  // CHANGE DAY

  const handleDayChange = (day) => {
    setActiveDay(day);
    setSelectedPlanId(workouts[day]?.[0]?.id || "");
  };

  // CREATE PLAN

  const openCreatePlan = () => {
    setEditingPlanId(null);

    setNewPlan({
      day: activeDay,
      focus: "",
      category: "STRENGTH",
      exercises: [createEmptyExercise()],
    });

    setView("create");
  };

  // EDIT PLAN

  const openEditPlan = (plan) => {
    setEditingPlanId(plan.id);

    setNewPlan({
      day: activeDay,
      focus: plan.focus,
      category: plan.category,
      exercises: plan.exercises.length
        ? plan.exercises.map((exercise) => ({ ...exercise }))
        : [createEmptyExercise()],
    });

    setView("create");
  };

  // DELETE PLAN

  const handleDeletePlan = (plan) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${plan.focus}"? Its member assignments will also be removed.`
    );

    if (!confirmed) return;

    setWorkouts((prev) => ({
      ...prev,
      [activeDay]: (prev[activeDay] || []).filter(
        (item) => item.id !== plan.id
      ),
    }));

    setAssignments((prev) =>
      prev.filter((item) => item.planId !== plan.id)
    );

    const remaining = currentDayPlans.filter(
      (item) => item.id !== plan.id
    );

    setSelectedPlanId(remaining[0]?.id || "");
  };

  // SAVE PLAN

  const handleSavePlan = (e) => {
    e.preventDefault();

    const focus = newPlan.focus.trim();

    if (!focus) {
      alert("Please enter a workout plan name.");
      return;
    }

    const validExercises = newPlan.exercises
      .filter((exercise) => exercise.name.trim())
      .map((exercise) => ({
        ...exercise,
        name: exercise.name.trim(),
        sets: Math.max(1, Number(exercise.sets) || 1),
        reps: String(exercise.reps).trim(),
        rest: String(exercise.rest).trim(),
      }));

    if (
      newPlan.category !== "RECOVERY" &&
      validExercises.length === 0
    ) {
      alert("Please add at least one exercise.");
      return;
    }

    if (editingPlanId) {
      const updatedPlan = {
        id: editingPlanId,
        focus,
        category: newPlan.category,
        exercises: validExercises,
      };

      setWorkouts((prev) => ({
        ...prev,
        [activeDay]: (prev[activeDay] || []).map((plan) =>
          plan.id === editingPlanId ? updatedPlan : plan
        ),
      }));

      setAssignments((prev) =>
        prev.map((item) =>
          item.planId === editingPlanId
            ? { ...item, workout: focus }
            : item
        )
      );

      setSelectedPlanId(editingPlanId);
    } else {
      const createdPlan = {
        id: `custom-${Date.now()}`,
        focus,
        category: newPlan.category,
        exercises: validExercises,
      };

      setWorkouts((prev) => ({
        ...prev,
        [newPlan.day]: [
          ...(prev[newPlan.day] || []),
          createdPlan,
        ],
      }));

      setActiveDay(newPlan.day);
      setSelectedPlanId(createdPlan.id);
    }

    setEditingPlanId(null);
    setView("dashboard");
  };

  // EXERCISE BUILDER

  const updateExercise = (index, field, value) => {
    setNewPlan((prev) => ({
      ...prev,
      exercises: prev.exercises.map((exercise, i) =>
        i === index
          ? { ...exercise, [field]: value }
          : exercise
      ),
    }));
  };

  const addExerciseRow = () => {
    setNewPlan((prev) => ({
      ...prev,
      exercises: [
        ...prev.exercises,
        createEmptyExercise(),
      ],
    }));
  };

  const removeExerciseRow = (index) => {
    setNewPlan((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index),
    }));
  };

  // ASSIGN WORKOUT

  const openAssignPage = () => {
    setAssignDay(activeDay);
    setAssignPlanId(currentWorkout?.id || "");
    setSelectedMember("");
    setSearch("");
    setView("assign");
  };

  const handleAssignDayChange = (day) => {
    setAssignDay(day);
    setAssignPlanId(workouts[day]?.[0]?.id || "");
    setSelectedMember("");
  };

  const isMemberAssigned = (memberId) =>
    assignments.some(
      (item) =>
        item.memberId === memberId &&
        item.day === assignDay
    );

  const handleAssign = (e) => {
    e.preventDefault();

    if (!selectedMember) {
      alert("Please select a member.");
      return;
    }

    const member = members.find(
      (item) => item.id === Number(selectedMember)
    );

    const workout = (workouts[assignDay] || []).find(
      (plan) => plan.id === assignPlanId
    );

    if (!member || !workout) {
      alert("Please select a valid member and workout.");
      return;
    }

    if (isMemberAssigned(member.id)) {
      alert("This member already has a workout assigned for this day.");
      return;
    }

    setAssignments((prev) => [
      ...prev,
      {
        id: `${member.id}-${assignDay}-${Date.now()}`,
        memberId: member.id,
        memberName: member.name,
        day: assignDay,
        planId: workout.id,
        workout: workout.focus,
      },
    ]);

    setView("dashboard");
    setActiveDay(assignDay);
    setSelectedPlanId(workout.id);
  };

  const removeAssignment = (assignment) => {
    const confirmed = window.confirm(
      `Remove ${assignment.memberName}'s workout assignment?`
    );

    if (!confirmed) return;

    setAssignments((prev) =>
      prev.filter((item) => item.id !== assignment.id)
    );
  };

  const backToDashboard = () => {
    setView("dashboard");
    setEditingPlanId(null);
  };

  // =====================================
  // CREATE / EDIT PAGE
  // =====================================

  if (view === "create") {
    return (
      <div className="workout-page">

        <div className="form-page-top">
          <button className="back-btn" onClick={backToDashboard}>
            <ArrowLeft size={19} />
            Back to Workout Plans
          </button>

          <div className="form-page-heading">
            <span className="workout-eyebrow">
              KINETIX / WORKOUT MANAGEMENT
            </span>

            <h1>
              {editingPlanId ? "EDIT" : "CREATE"}{" "}
              <span>WORKOUT PLAN</span>
            </h1>

            <p>
              {editingPlanId
                ? "Update your existing training schedule and exercises."
                : "Build a new workout and add it to your weekly schedule."}
            </p>
          </div>
        </div>

        <form className="plan-form-card" onSubmit={handleSavePlan}>

          <div className="form-section-title">
            <div className="form-section-icon">
              <Target size={22} />
            </div>

            <div>
              <h2>Workout Information</h2>
              <p>Enter the basic details of your training plan.</p>
            </div>
          </div>

          <div className="form-grid">

            <div className="form-field">
              <label>WORKOUT DAY</label>

              <select
                value={newPlan.day}
                disabled={!!editingPlanId}
                onChange={(e) =>
                  setNewPlan((prev) => ({
                    ...prev,
                    day: e.target.value,
                  }))
                }
              >
                {weekDays.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>WORKOUT CATEGORY</label>

              <select
                value={newPlan.category}
                onChange={(e) =>
                  setNewPlan((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
              >
                <option value="STRENGTH">Strength</option>
                <option value="CARDIO">Cardio</option>
                <option value="RECOVERY">Recovery</option>
                <option value="FLEXIBILITY">Flexibility</option>
              </select>
            </div>

            <div className="form-field full-field">
              <label>WORKOUT NAME / TRAINING FOCUS</label>

              <input
                type="text"
                placeholder="Example: Upper Body Strength"
                value={newPlan.focus}
                onChange={(e) =>
                  setNewPlan((prev) => ({
                    ...prev,
                    focus: e.target.value,
                  }))
                }
                required
              />
            </div>

          </div>

          <div className="form-divider" />

          <div className="exercise-builder-heading">
            <div>
              <span className="workout-eyebrow">PLAN CONTENT</span>
              <h2>Workout Exercises</h2>
              <p>Add exercises with sets, reps and rest time.</p>
            </div>

            <button
              type="button"
              className="secondary-green-btn"
              onClick={addExerciseRow}
              disabled={newPlan.category === "RECOVERY"}
            >
              <Plus size={17} />
              Add Exercise
            </button>
          </div>

          {newPlan.category === "RECOVERY" ? (
            <div className="recovery-note">
              <RotateCcw size={22} />
              Recovery plans do not require exercises.
            </div>
          ) : (
            <div className="exercise-builder-list">

              {newPlan.exercises.map((exercise, index) => (
                <div className="exercise-builder-row" key={index}>

                  <div className="builder-exercise-title">
                    <strong>Exercise {String(index + 1).padStart(2, "0")}</strong>

                    {newPlan.exercises.length > 1 && (
                      <button
                        type="button"
                        className="remove-exercise-btn"
                        onClick={() => removeExerciseRow(index)}
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="form-field">
                    <label>EXERCISE NAME</label>

                    <input
                      type="text"
                      placeholder="Example: Bench Press"
                      value={exercise.name}
                      onChange={(e) =>
                        updateExercise(index, "name", e.target.value)
                      }
                    />
                  </div>

                  <div className="exercise-input-grid">

                    <div className="form-field">
                      <label>SETS</label>

                      <input
                        type="number"
                        min="1"
                        value={exercise.sets}
                        onChange={(e) =>
                          updateExercise(index, "sets", e.target.value)
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>REPS / DURATION</label>

                      <input
                        type="text"
                        placeholder="12"
                        value={exercise.reps}
                        onChange={(e) =>
                          updateExercise(index, "reps", e.target.value)
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>REST TIME</label>

                      <input
                        type="text"
                        placeholder="60 sec"
                        value={exercise.rest}
                        onChange={(e) =>
                          updateExercise(index, "rest", e.target.value)
                        }
                      />
                    </div>

                  </div>
                </div>
              ))}

            </div>
          )}

          <div className="form-bottom-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={backToDashboard}
            >
              Cancel
            </button>

            <button type="submit" className="primary-green-btn">
              <Check size={18} />
              {editingPlanId ? "Save Changes" : "Create Workout Plan"}
            </button>
          </div>

        </form>
      </div>
    );
  }

  // =====================================
  // ASSIGN WORKOUT PAGE
  // =====================================

  if (view === "assign") {
    const availablePlans = workouts[assignDay] || [];

    return (
      <div className="workout-page">

        <div className="form-page-top">
          <button className="back-btn" onClick={backToDashboard}>
            <ArrowLeft size={19} />
            Back to Workout Plans
          </button>

          <div className="form-page-heading">
            <span className="workout-eyebrow">
              KINETIX / MEMBER MANAGEMENT
            </span>

            <h1>ASSIGN <span>WORKOUT</span></h1>

            <p>Choose a member and assign their weekly workout.</p>
          </div>
        </div>

        <form className="plan-form-card assign-form-card" onSubmit={handleAssign}>

          <div className="form-section-title">
            <div className="form-section-icon">
              <Users size={22} />
            </div>

            <div>
              <h2>Member Selection</h2>
              <p>Select the gym member who will receive this workout.</p>
            </div>
          </div>

          <div className="form-field">
            <label>SEARCH GYM MEMBER</label>

            <div className="search-input-wrap">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search member by name..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedMember("");
                }}
              />
            </div>
          </div>

          <div className="assign-member-list">
            {filteredMembers.map((member) => {
              const assigned = isMemberAssigned(member.id);

              return (
                <button
                  type="button"
                  key={member.id}
                  disabled={assigned}
                  className={`assign-member-option ${
                    selectedMember === String(member.id) ? "selected" : ""
                  } ${assigned ? "already-assigned" : ""}`}
                  onClick={() => setSelectedMember(String(member.id))}
                >
                  <div className="member-avatar">
                    {member.name.charAt(0)}
                  </div>

                  <div className="assign-member-info">
                    <strong>{member.name}</strong>
                    <span>{member.plan} Member</span>
                  </div>

                  {assigned ? (
                    <span className="assigned-label">ALREADY ASSIGNED</span>
                  ) : selectedMember === String(member.id) ? (
                    <Check color="#03ea04" size={21} />
                  ) : (
                    <Plus color="#03ea04" size={21} />
                  )}
                </button>
              );
            })}

            {filteredMembers.length === 0 && (
              <p className="no-members-found">No members found.</p>
            )}
          </div>

          <div className="form-divider" />

          <div className="form-section-title">
            <div className="form-section-icon">
              <CalendarDays size={22} />
            </div>

            <div>
              <h2>Workout Schedule</h2>
              <p>Choose the day and workout plan to assign.</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label>SELECT DAY</label>

              <select
                value={assignDay}
                onChange={(e) => handleAssignDayChange(e.target.value)}
              >
                {weekDays.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>SELECT WORKOUT</label>

              <select
                value={assignPlanId}
                onChange={(e) => setAssignPlanId(e.target.value)}
                disabled={availablePlans.length === 0}
              >
                {availablePlans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.focus}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {availablePlans.length === 0 ? (
            <div className="recovery-note">
              No workout plan is available for {assignDay}. Create a plan first.
            </div>
          ) : (
            <div className="assignment-preview">
              <span>SELECTED WORKOUT</span>

              <h3>
                {availablePlans.find((plan) => plan.id === assignPlanId)?.focus}
              </h3>

              <div className="preview-details">
                <span>
                  <Dumbbell size={16} />
                  {availablePlans.find((plan) => plan.id === assignPlanId)?.exercises.length || 0} Exercises
                </span>

                <span>
                  <Target size={16} />
                  {availablePlans.find((plan) => plan.id === assignPlanId)?.category}
                </span>
              </div>
            </div>
          )}

          <div className="form-bottom-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={backToDashboard}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-green-btn"
              disabled={
                !selectedMember ||
                !assignPlanId ||
                availablePlans.length === 0
              }
            >
              <Check size={18} />
              Assign Workout
            </button>
          </div>

        </form>
      </div>
    );
  }

  // =====================================
  // MAIN DASHBOARD
  // =====================================

  return (
    <div className="workout-page">

      {/* HEADER */}

      <div className="workout-header">
        <div>
          {/* <span className="workout-eyebrow">
            KINETIX FITNESS CLUB / MANAGEMENT
          </span> */}

          <h1>WORKOUT <span>PLANS</span></h1>

          {/* <p>Manage weekly training schedules and member workouts.</p> */}
        </div>

        <div className="workout-header-actions">
          <button className="secondary-green-btn" onClick={openCreatePlan}>
            <Plus size={19} />
            Create New Plan
          </button>

          <button className="primary-green-btn" onClick={openAssignPage}>
            <Users size={18} />
            Assign Workout
          </button>
        </div>
      </div>

      {/* STATS */}

      <div className="workout-stats">

        <div className="workout-stat-card">
          <div className="stat-icon"><CalendarDays /></div>
          <div>
            <span>WEEKLY SCHEDULE</span>
            <h2>07 <small>Days</small></h2>
          </div>
        </div>

        <div className="workout-stat-card">
          <div className="stat-icon"><Users /></div>
          <div>
            <span>TOTAL MEMBERS</span>
            <h2>{String(members.length).padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="workout-stat-card">
          <div className="stat-icon"><ClipboardList /></div>
          <div>
            <span>ASSIGNMENTS</span>
            <h2>{String(assignments.length).padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="workout-stat-card">
          <div className="stat-icon"><Activity /></div>
          <div>
            <span>TRAINING DAYS</span>
            <h2>{String(trainingDays).padStart(2, "0")}</h2>
          </div>
        </div>

      </div>

      {/* WEEKLY SCHEDULE */}

      <section className="days-section">

        <div className="section-heading">
          <div>
            <span className="workout-eyebrow">YOUR TRAINING SCHEDULE</span>
            <h2>Weekly <span>Workout Split</span></h2>
          </div>

          <span className="section-count">{totalPlans} TOTAL PLANS</span>
        </div>

        <div className="days-navigation">
          {weekDays.map((day, index) => (
            <button
              key={day}
              className={`day-tab ${activeDay === day ? "active" : ""}`}
              onClick={() => handleDayChange(day)}
            >
              <span>DAY 0{index + 1}</span>
              <strong>{day.slice(0, 3).toUpperCase()}</strong>
              <small>{(workouts[day] || []).length} PLANS</small>
            </button>
          ))}
        </div>
      </section>

      {/* WORKOUT DETAILS */}

      <section className="workout-content">

        <div className="workout-content-header">

          <div>
            <span className="workout-eyebrow">
              DAY {String(weekDays.indexOf(activeDay) + 1).padStart(2, "0")} / WEEKLY TRAINING
            </span>

            <h2>{currentWorkout?.focus || "No Workout Plan"}</h2>

            <p>Training schedule for {activeDay}.</p>
          </div>

          {currentWorkout && (
            <div className="workout-management-actions">
              <span className={`category-badge ${currentWorkout.category.toLowerCase()}`}>
                {currentWorkout.category}
              </span>

              <button
                className="edit-workout-btn"
                onClick={() => openEditPlan(currentWorkout)}
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                className="delete-workout-btn"
                onClick={() => handleDeletePlan(currentWorkout)}
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          )}
        </div>

        {/* MULTIPLE PLANS */}

        {currentDayPlans.length > 1 && (
          <div className="day-plan-selector">
            <span>SELECT WORKOUT PLAN</span>

            <div className="day-plan-buttons">
              {currentDayPlans.map((plan) => (
                <button
                  key={plan.id}
                  className={`day-plan-button ${
                    currentWorkout?.id === plan.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedPlanId(plan.id)}
                >
                  {plan.focus}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* EXERCISE TABLE */}

        {currentWorkout ? (
          currentWorkout.exercises.length > 0 ? (
            <>
              <div className="exercise-table-wrap">
                <table className="exercise-table">
                  <thead>
                    <tr>
                      <th>EXERCISE NAME</th>
                      <th>SETS</th>
                      <th>REPS / DURATION</th>
                      <th>REST TIME</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentWorkout.exercises.map((exercise, index) => (
                      <tr key={`${exercise.name}-${index}`}>
                        <td>
                          <div className="exercise-name">
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <strong>{exercise.name}</strong>
                          </div>
                        </td>

                        <td>{exercise.sets}</td>
                        <td>{exercise.reps}</td>
                        <td className="rest-value">{exercise.rest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="workout-footer">
                <div>
                  <span>TOTAL EXERCISES</span>
                  <strong>{currentWorkout.exercises.length}</strong>
                </div>

                <div>
                  <span>TRAINING FOCUS</span>
                  <strong>{currentWorkout.focus}</strong>
                </div>

                <button className="footer-assign-btn" onClick={openAssignPage}>
                  <Plus size={17} />
                  Assign to Member
                </button>
              </div>
            </>
          ) : (
            <div className="rest-day-card">
              <RotateCcw size={42} />
              <h2>REST & RECOVERY</h2>
              <p>
                Recovery is part of your progress. Give your muscles
                time to repair, hydrate and prepare for the next week.
              </p>
              <button className="primary-green-btn" onClick={openAssignPage}>
                Assign Recovery Plan
              </button>
            </div>
          )
        ) : (
          <div className="no-day-plan">
            <Dumbbell size={38} />
            <h3>No Workout Plan</h3>
            <p>Create a new plan to add training for {activeDay}.</p>
            <button className="primary-green-btn" onClick={openCreatePlan}>
              <Plus size={17} />
              Create Workout Plan
            </button>
          </div>
        )}

        {/* DAILY MEMBERS */}

        <div className="day-members-section">
          <div className="section-heading">
            <div>
              <span className="workout-eyebrow">DAILY MEMBER OVERVIEW</span>
              <h2>Members Assigned <span>Today</span></h2>
            </div>

            <span className="section-count">{dayAssignments.length} ASSIGNED</span>
          </div>

          {dayAssignments.length > 0 ? (
            <div className="day-members-list">
              {dayAssignments.map((assignment) => (
                <div className="day-member-card" key={assignment.id}>
                  <div className="member-avatar">
                    {assignment.memberName.charAt(0)}
                  </div>

                  <div className="assignment-member">
                    <strong>{assignment.memberName}</strong>
                    <span>{assignment.workout}</span>
                  </div>

                  <span className="assigned-status">
                    <Check size={14} /> Assigned
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-message">
              No members assigned to {activeDay} yet.
            </p>
          )}
        </div>
      </section>

      {/* ALL ASSIGNMENTS */}

      <section className="assignments-section">

        <div className="section-heading">
          <div>
            <span className="workout-eyebrow">MEMBER MANAGEMENT</span>
            <h2>Assigned <span>Workouts</span></h2>
          </div>

          <span className="section-count">
            {assignments.length} ASSIGNMENTS
          </span>
        </div>

        {assignments.length > 0 ? (
          <div className="assignment-list">
            {assignments.map((assignment) => (
              <div className="assignment-row" key={assignment.id}>

                <div className="member-avatar">
                  {assignment.memberName.charAt(0)}
                </div>

                <div className="assignment-member">
                  <strong>{assignment.memberName}</strong>
                  <span>{assignment.workout}</span>
                </div>

                <span className="assignment-day">
                  {assignment.day}
                </span>

                <span className="assigned-status">
                  <Check size={14} /> Assigned
                </span>

                <button
                  className="remove-assignment"
                  title="Remove assignment"
                  onClick={() => removeAssignment(assignment)}
                >
                  <Trash2 size={17} />
                </button>

              </div>
            ))}
          </div>
        ) : (
          <div className="empty-assignments">
            <ClipboardList size={38} />
            <h3>No Workout Assignments Yet</h3>
            <p>Assign workouts to your gym members to get started.</p>

            <button className="primary-green-btn" onClick={openAssignPage}>
              <Plus size={17} />
              Assign First Workout
            </button>
          </div>
        )}

      </section>

    </div>
  );
}

export default WorkoutPlan;
