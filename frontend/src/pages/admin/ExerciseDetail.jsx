
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft, Pencil, Save, X, Trash2,
  Dumbbell, Target, Activity, CheckCircle
} from "lucide-react";
import "./ExerciseDetail.css";

const defaultExercises = [
  {
    id: 1,
    name: "Barbell Bench Press",
    category: "Chest",
    equipment: "Barbell",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000",
    description: "The bench press is a compound exercise that targets the chest, shoulders, and triceps.",
    muscles: ["Pectoralis Major", "Triceps", "Anterior Deltoid"],
    instructions: [
      "Lie flat on the bench with your feet planted on the floor.",
      "Grip the barbell slightly wider than shoulder-width.",
      "Lower the bar to your mid-chest, keeping elbows at a 45-degree angle.",
      "Push the bar back up until your arms are fully extended."
    ],
    sets: "3-4",
    reps: "10-12",
    duration: "45 Minutes",
    difficulty: "Intermediate"
  },
  {
    id: 2,
    name: "Incline Dumbbell Press",
    category: "Chest",
    equipment: "Dumbbell",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000",
    description: "Targets the upper chest and helps build overall chest mass.",
    muscles: ["Upper Pectoralis", "Triceps"],
    instructions: [
      "Set the bench to a 30-45 degree incline.",
      "Hold dumbbells at shoulder level.",
      "Press the weights up until your arms are straight.",
      "Slowly lower them back to the starting position."
    ],
    sets: "3",
    reps: "12",
    duration: "30 Minutes",
    difficulty: "Intermediate"
  },
  {
    id: 3,
    name: "Push-Up",
    category: "Chest",
    equipment: "Bodyweight",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000",
    description: "A classic bodyweight exercise for chest, core, and triceps.",
    muscles: ["Pectoralis Major", "Core", "Triceps"],
    instructions: [
      "Start in a high plank position.",
      "Lower your body until your chest nearly touches the floor.",
      "Push back up to the starting position.",
      "Keep your core tight throughout the movement."
    ],
    sets: "3",
    reps: "15",
    duration: "15 Minutes",
    difficulty: "Beginner"
  },
  {
    id: 4,
    name: "Cable Chest Fly",
    category: "Chest",
    equipment: "Machine",
    image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?q=80&w=1000",
    description: "An isolation exercise for developing the chest muscles.",
    muscles: ["Chest"],
    instructions: [
      "Stand between cable machines.",
      "Hold both handles with arms slightly bent.",
      "Bring your hands together in front of your chest.",
      "Slowly return to the starting position."
    ],
    sets: "3",
    reps: "12",
    duration: "25 Minutes",
    difficulty: "Intermediate"
  },
  {
    id: 5,
    name: "Conventional Deadlift",
    category: "Back",
    equipment: "Barbell",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1000",
    description: "A compound exercise that trains the back, glutes, and hamstrings.",
    muscles: ["Back", "Glutes", "Hamstrings"],
    instructions: [
      "Stand with feet hip-width apart.",
      "Grip the bar with your hands outside your knees.",
      "Keep your back neutral and lift the bar.",
      "Lower the bar with control."
    ],
    sets: "4",
    reps: "8",
    duration: "40 Minutes",
    difficulty: "Advanced"
  },
  {
    id: 6,
    name: "Pull-Up",
    category: "Back",
    equipment: "Bodyweight",
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?q=80&w=1000",
    description: "A bodyweight exercise that builds upper-body pulling strength.",
    muscles: ["Back", "Biceps"],
    instructions: [
      "Hang from a pull-up bar.",
      "Pull yourself upwards.",
      "Bring your chin above the bar.",
      "Lower yourself slowly."
    ],
    sets: "3",
    reps: "10",
    duration: "20 Minutes",
    difficulty: "Advanced"
  },
  {
    id: 7,
    name: "Barbell Squat",
    category: "Legs",
    equipment: "Barbell",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000",
    description: "A compound lower-body exercise targeting the quadriceps and glutes.",
    muscles: ["Quadriceps", "Glutes"],
    instructions: [
      "Place the bar on your upper back.",
      "Stand with your feet shoulder-width apart.",
      "Bend your knees and hips to lower yourself.",
      "Push through your feet to return to standing."
    ],
    sets: "4",
    reps: "12",
    duration: "35 Minutes",
    difficulty: "Intermediate"
  }
];

const categories = [
  "Chest", "Back", "Legs", "Shoulders", "Arms"
];

const equipmentOptions = [
  "Barbell", "Dumbbell", "Machine", "Cable",
  "Bodyweight", "Resistance Band", "Other"
];

const normalizeExercise = (exercise) => {
  const instructions = Array.isArray(exercise.instructions)
    ? exercise.instructions
    : typeof exercise.instructions === "string"
      ? exercise.instructions.split("\n").filter(Boolean)
      : [];

  const muscles = Array.isArray(exercise.muscles)
    ? exercise.muscles
    : typeof exercise.muscles === "string"
      ? exercise.muscles.split(",").map(m => m.trim()).filter(Boolean)
      : [];

  return {
    ...exercise,
    description: exercise.description || "",
    muscles,
    instructions,
    sets: exercise.sets || "",
    reps: exercise.reps || "",
    duration: exercise.duration || "",
    difficulty: exercise.difficulty || "Beginner"
  };
};

const ExerciseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [exercise, setExercise] = useState(null);
  const [editMode, setEditMode] = useState(
    location.state?.edit === true
  );

  const [formData, setFormData] = useState(null);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    let storedExercises = [];

    try {
      storedExercises = JSON.parse(
        localStorage.getItem("kinetix_exercises") || "[]"
      );
    } catch {
      storedExercises = [];
    }

    // Stored data takes priority over default data.
    const allExercises = [
      ...defaultExercises,
      ...storedExercises.filter(
        saved => !defaultExercises.some(item => item.id === saved.id)
      )
    ].map(normalizeExercise);

    const found = allExercises.find(
      item => String(item.id) === String(id)
    );

    setExercise(found || null);

    if (found) {
      setFormData({
        ...found,
        muscles: found.muscles.join(", "),
        instructions: found.instructions.join("\n")
      });
    }
  }, [id]);

  const handleBack = () => {
    navigate("/dashboard/exercises/library");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Exercise name is required.");
      return;
    }

    const updatedExercise = {
      ...formData,
      id: exercise.id,
      name: formData.name.trim(),
      muscles: formData.muscles
        .split(",")
        .map(m => m.trim())
        .filter(Boolean),
      instructions: formData.instructions
        .split("\n")
        .map(step => step.trim())
        .filter(Boolean),
      description: formData.description.trim()
    };

    let storedExercises = [];

    try {
      storedExercises = JSON.parse(
        localStorage.getItem("kinetix_exercises") || "[]"
      );
    } catch {
      storedExercises = [];
    }

    const exists = storedExercises.some(
      item => String(item.id) === String(exercise.id)
    );

    if (exists) {
      storedExercises = storedExercises.map(item =>
        String(item.id) === String(exercise.id)
          ? updatedExercise
          : item
      );
    } else {
      storedExercises.push(updatedExercise);
    }

    localStorage.setItem(
      "kinetix_exercises",
      JSON.stringify(storedExercises)
    );

    setExercise(normalizeExercise(updatedExercise));
    setFormData({
      ...updatedExercise,
      muscles: updatedExercise.muscles.join(", "),
      instructions: updatedExercise.instructions.join("\n")
    });

    setEditMode(false);
    setSavedMessage(true);

    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this exercise?"
    );

    if (!confirmed) return;

    let storedExercises = [];

    try {
      storedExercises = JSON.parse(
        localStorage.getItem("kinetix_exercises") || "[]"
      );
    } catch {
      storedExercises = [];
    }

    storedExercises = storedExercises.filter(
      item => String(item.id) !== String(exercise.id)
    );

    // Remove the deleted exercise from the stored collection.
    // Default exercises are seeded into storage when needed.
    const deletedDefault = defaultExercises.find(
      item => String(item.id) === String(exercise.id)
    );

    if (deletedDefault) {
      const existing = storedExercises.some(
        item => String(item.id) === String(exercise.id)
      );

      if (!existing) {
        storedExercises.push({
          ...deletedDefault,
          deleted: true
        });
      }
    }

    localStorage.setItem(
      "kinetix_exercises",
      JSON.stringify(storedExercises)
    );

    // For default exercises, mark deletion in storage.
    // The library should use the same deletion marker.
    navigate("/dashboard/exercises/library");
  };

  if (!exercise || !formData) {
    return (
      <div className="exdet-container">
        <button className="exdet-back-btn" onClick={handleBack}>
          <ArrowLeft size={18} /> Back to Library
        </button>
        <div className="exdet-not-found">
          <Dumbbell size={45} />
          <h2>Exercise Not Found</h2>
          <p>This exercise may have been deleted or does not exist.</p>
          <button onClick={handleBack}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="exdet-container">

      <div className="exdet-topbar">
        <button className="exdet-back-btn" onClick={handleBack}>
          <ArrowLeft size={18} /> Back to Library
        </button>

        <div className="exdet-top-actions">
          {!editMode ? (
            <>
              <button
                className="exdet-edit-btn"
                onClick={() => setEditMode(true)}
              >
                <Pencil size={17} /> Edit Exercise
              </button>

              <button
                className="exdet-delete-btn"
                onClick={handleDelete}
              >
                <Trash2 size={17} /> Delete
              </button>
            </>
          ) : (
            <>
              <button
                className="exdet-cancel-btn"
                onClick={() => {
                  setFormData({
                    ...exercise,
                    muscles: exercise.muscles.join(", "),
                    instructions: exercise.instructions.join("\n")
                  });
                  setEditMode(false);
                }}
              >
                <X size={17} /> Cancel
              </button>

              <button
                className="exdet-save-btn"
                onClick={handleSave}
              >
                <Save size={17} /> Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      {savedMessage && (
        <div className="exdet-success">
          <CheckCircle size={19} />
          Exercise updated successfully!
        </div>
      )}

      {editMode ? (
        <form className="exdet-edit-form" onSubmit={handleSave}>
          <div className="exdet-form-heading">
            <div>
              <h1>Edit Exercise Details</h1>
              <p>Update the exercise information below.</p>
            </div>
            <Pencil size={27} />
          </div>

          <div className="exdet-form-grid">

            <div className="exdet-field">
              <label>Exercise Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="exdet-field">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="exdet-field">
              <label>Equipment</label>
              <select
                name="equipment"
                value={formData.equipment}
                onChange={handleChange}
              >
                {equipmentOptions.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="exdet-field">
              <label>Target Muscles</label>
              <input
                name="muscles"
                value={formData.muscles}
                onChange={handleChange}
                placeholder="Chest, Triceps, Shoulders"
              />
            </div>

            <div className="exdet-field">
              <label>Sets</label>
              <input
                name="sets"
                value={formData.sets}
                onChange={handleChange}
                placeholder="3"
              />
            </div>

            <div className="exdet-field">
              <label>Repetitions</label>
              <input
                name="reps"
                value={formData.reps}
                onChange={handleChange}
                placeholder="12"
              />
            </div>

            <div className="exdet-field">
              <label>Duration</label>
              <input
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="30 Minutes"
              />
            </div>

            <div className="exdet-field">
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

            <div className="exdet-field exdet-full">
              <label>Image URL</label>
              <input
                name="image"
                type="url"
                value={formData.image}
                onChange={handleChange}
                placeholder="Paste image URL"
              />
              {formData.image && (
                <img
                  src={formData.image}
                  className="exdet-image-preview"
                  alt="Exercise preview"
                />
              )}
            </div>

            <div className="exdet-field exdet-full">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <div className="exdet-field exdet-full">
              <label>Instructions (Write each step on a new line)</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                rows="7"
                placeholder={"Step 1\nStep 2\nStep 3"}
              />
            </div>

          </div>

          <div className="exdet-form-footer">
            <button
              type="button"
              className="exdet-cancel-btn"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>

            <button type="submit" className="exdet-save-btn">
              <Save size={18} /> Save Changes
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="exdet-layout">

            <div className="exdet-left">

              <div className="exdet-image-wrapper">
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  className="exdet-image"
                />
              </div>

              <div className="exdet-tags">
                <span className="exdet-tag">{exercise.category}</span>
                <span className="exdet-tag outline">
                  {exercise.equipment}
                </span>
                <span className="exdet-tag outline">
                  {exercise.difficulty}
                </span>
              </div>

              <h1>{exercise.name}</h1>

              <p className="exdet-desc">
                {exercise.description || "No description available."}
              </p>

              <div className="exdet-muscles">
                <h3><Target size={19} /> Target Muscles</h3>

                <div className="exdet-muscle-list">
                  {exercise.muscles.length > 0 ? (
                    exercise.muscles.map((muscle, index) => (
                      <span key={index}>{muscle}</span>
                    ))
                  ) : (
                    <span>Not specified</span>
                  )}
                </div>
              </div>

            </div>

            <div className="exdet-right">

              <h2>How to Perform</h2>

              <div className="exdet-steps">
                {exercise.instructions.length > 0 ? (
                  exercise.instructions.map((step, index) => (
                    <div className="exdet-step" key={index}>
                      <span className="exdet-step-num">
                        {index + 1}
                      </span>
                      <p>{step}</p>
                    </div>
                  ))
                ) : (
                  <p>No instructions available.</p>
                )}
              </div>

            </div>

          </div>

          <div className="exdet-extra-stats">
            <div>
              <Dumbbell />
              <span>Sets</span>
              <strong>{exercise.sets || "Not specified"}</strong>
            </div>

            <div>
              <Activity />
              <span>Repetitions</span>
              <strong>{exercise.reps || "Not specified"}</strong>
            </div>

            <div>
              <CheckCircle />
              <span>Duration</span>
              <strong>{exercise.duration || "Not specified"}</strong>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default ExerciseDetail;
