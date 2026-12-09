
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, ArrowLeft, Save } from "lucide-react";
import "./ExerciseLibrary.css";

const exercisesData = [
  { id: 1, name: "Barbell Bench Press", category: "Chest", equipment: "Barbell", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, name: "Incline Dumbbell Press", category: "Chest", equipment: "Dumbbell", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, name: "Push-Up", category: "Chest", equipment: "Bodyweight", image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, name: "Cable Chest Fly", category: "Chest", equipment: "Machine", image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, name: "Conventional Deadlift", category: "Back", equipment: "Barbell", image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, name: "Pull-Up", category: "Back", equipment: "Bodyweight", image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=1000&auto=format&fit=crop" },
  { id: 7, name: "Barbell Squat", category: "Legs", equipment: "Barbell", image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop" },
];

const STORAGE_KEY = "kinetix_exercises";

const emptyForm = {
  name: "",
  category: "Chest",
  equipment: "Barbell",
  image: "",
  description: "",
  muscles: "",
  sets: "",
  reps: "",
  duration: "",
  difficulty: "Beginner",
  instructions: ""
};

// Read exercises safely from localStorage
const getExercisesFromStorage = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");

    if (!Array.isArray(saved)) {
      return exercisesData;
    }

    const deletedIds = saved
      .filter(item => item && item.deleted)
      .map(item => String(item.id));

    const savedMap = new Map(
      saved
        .filter(item => item && !item.deleted && item.id !== undefined)
        .map(item => [String(item.id), item])
    );

    const defaults = exercisesData
      .filter(item => !deletedIds.includes(String(item.id)))
      .map(item => ({
        ...item,
        ...(savedMap.get(String(item.id)) || {})
      }));

    const custom = saved.filter(
      item =>
        item &&
        !item.deleted &&
        item.id !== undefined &&
        !exercisesData.some(
          ex => String(ex.id) === String(item.id)
        )
    );

    return [...defaults, ...custom];
  } catch (error) {
    console.error("Could not read exercises:", error);
    return exercisesData;
  }
};

// Save visible exercises without losing deleted exercise records
const saveExercisesToStorage = (visibleExercises) => {
  try {
    const previous = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const deletedRecords = Array.isArray(previous)
      ? previous.filter(item => item && item.deleted)
      : [];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        ...visibleExercises.filter(item => !item.deleted),
        ...deletedRecords
      ])
    );
  } catch (error) {
    console.error("Could not save exercises:", error);
  }
};

const ExerciseLibrary = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAddScreen, setShowAddScreen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const [exercises, setExercises] = useState(
    () => getExercisesFromStorage()
  );

  const categories = [
    "All",
    "Chest",
    "Back",
    "Legs",
    "Shoulders",
    "Arms"
  ];

  // Save exercises whenever the list changes
  useEffect(() => {
    saveExercisesToStorage(exercises);
  }, [exercises]);

  // Filter exercises
  const filteredExercises = exercises.filter(ex => {
    const matchesSearch =
      ex.name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || ex.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Handle form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new exercise
  const handleAddExercise = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter exercise name.");
      return;
    }

    const newExercise = {
      ...formData,
      id: Date.now(),
      name: formData.name.trim(),
      image: formData.image.trim() ||
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000",
      muscles: formData.muscles
        .split(",")
        .map(m => m.trim())
        .filter(Boolean),
      instructions: formData.instructions
        .split("\n")
        .map(step => step.trim())
        .filter(Boolean)
    };

    const updatedExercises = [...exercises, newExercise];

    setExercises(updatedExercises);
    saveExercisesToStorage(updatedExercises);

    setFormData(emptyForm);
    setShowAddScreen(false);
    setSearchTerm("");
    setActiveCategory("All");

    alert("Exercise added successfully!");
  };

  // ADD EXERCISE SCREEN
  if (showAddScreen) {
    return (
      <div className="exlib-container exlib-add-screen">

        <button
          className="exlib-back-btn"
          onClick={() => setShowAddScreen(false)}
        >
          <ArrowLeft size={19} />
          Back to Exercise Library
        </button>

        <div className="exlib-screen-heading">
          <div>
            <h1>Add New Exercise</h1>
            <p>Add a new exercise to your KINETIX library.</p>
          </div>

          <Plus size={30} />
        </div>

        <form
          className="exlib-add-form"
          onSubmit={handleAddExercise}
        >
          <h3>Exercise Information</h3>

          <div className="exlib-form-grid">

            <div className="exlib-field">
              <label>Exercise Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter exercise name"
                required
              />
            </div>

            <div className="exlib-field">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.filter(c => c !== "All").map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="exlib-field">
              <label>Equipment</label>
              <select
                name="equipment"
                value={formData.equipment}
                onChange={handleChange}
              >
                {[
                  "Barbell",
                  "Dumbbell",
                  "Machine",
                  "Cable",
                  "Bodyweight",
                  "Resistance Band",
                  "Other"
                ].map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="exlib-field">
              <label>Target Muscles</label>
              <input
                name="muscles"
                value={formData.muscles}
                onChange={handleChange}
                placeholder="Chest, Triceps, Shoulders"
              />
            </div>

            <div className="exlib-field">
              <label>Sets</label>
              <input
                name="sets"
                value={formData.sets}
                onChange={handleChange}
                placeholder="e.g. 3"
              />
            </div>

            <div className="exlib-field">
              <label>Repetitions</label>
              <input
                name="reps"
                value={formData.reps}
                onChange={handleChange}
                placeholder="e.g. 12"
              />
            </div>

            <div className="exlib-field">
              <label>Duration</label>
              <input
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 30 Minutes"
              />
            </div>

            <div className="exlib-field">
              <label>Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="exlib-field exlib-full-width">
              <label>Exercise Image URL</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Paste image URL"
              />
            </div>

            <div className="exlib-field exlib-full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write exercise description..."
                rows="4"
              />
            </div>

            <div className="exlib-field exlib-full-width">
              <label>Instructions (Each step on a new line)</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                placeholder={"Step 1\nStep 2\nStep 3"}
                rows="6"
              />
            </div>

          </div>

          <div className="exlib-form-actions">

            <button
              type="button"
              className="exlib-cancel-btn"
              onClick={() => setShowAddScreen(false)}
            >
              Cancel
            </button>

            <button type="submit" className="exlib-save-btn">
              <Save size={18} />
              Save Exercise
            </button>

          </div>
        </form>
      </div>
    );
  }

  // MAIN LIBRARY SCREEN
  return (
    <div className="exlib-container">

      <div className="exlib-header">
        <div>
          <h1>Exercise Library</h1>
          <p>Browse all available exercises for your routine.</p>
        </div>

        <button
          className="exlib-add-btn"
          onClick={() => {
            setFormData(emptyForm);
            setShowAddScreen(true);
          }}
        >
          <Plus size={19} />
          Add Exercise
        </button>
      </div>

      <div className="exlib-search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search exercises..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="exlib-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="exlib-grid">
        {filteredExercises.map(exercise => (
          <div
            key={exercise.id}
            className="exlib-card"
          >
            <div className="exlib-image-wrapper">
              <img
                src={exercise.image}
                alt={exercise.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000";
                }}
              />

              <span className="exlib-badge">
                {exercise.category}
              </span>
            </div>

            <div className="exlib-card-content">
              <h3>{exercise.name}</h3>
              <p>Equipment: {exercise.equipment}</p>

              <button
                className="exlib-view-btn"
                onClick={() =>
                  navigate(
                    `/dashboard/exercises/details/${exercise.id}`
                  )
                }
              >
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="exlib-empty">
          <p>No exercises found.</p>
        </div>
      )}

    </div>
  );
};

export default ExerciseLibrary;
