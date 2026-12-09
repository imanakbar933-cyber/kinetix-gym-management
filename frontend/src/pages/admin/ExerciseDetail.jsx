import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft, Pencil, Save, X, Trash2,
  Dumbbell, Target, Activity, CheckCircle, Lightbulb
} from "lucide-react";
import "./ExerciseDetail.css";

const defaultExercises = [
  {
    id: 1, name: "Barbell Bench Press", category: "Chest", equipment: "Barbell", difficulty: "Beginner",
    videoId: "IODxDxX7oi4", 
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000",
    description: "The bench press is a compound exercise that targets the chest, shoulders, and triceps.",
    muscles: ["Chest", "Triceps", "Shoulders"],
    instructions: [
      "Lie flat with your feet planted and shoulder blades pulled back and down.",
      "Grip the bar slightly wider than shoulder width and unrack it over your chest.",
      "Lower under control until the bar touches the mid-chest.",
      "Press back up to a locked-out position without letting the elbows flare fully."
    ],
    tips: [
      "Keep wrists stacked over the elbows.",
      "Use a spotter when working near a maximum."
    ],
    sets: "3-4", reps: "10-12", duration: "45 Minutes"
  },
  {
    id: 2, name: "Incline Dumbbell Press", category: "Chest", equipment: "Dumbbell", difficulty: "Intermediate",
    videoId: "8iPEnn-ltC8", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000",
    description: "Targets the upper chest and helps build overall chest mass.",
    muscles: ["Upper Pectoralis", "Triceps"],
    instructions: [
      "Set the bench to a 30-45 degree incline.",
      "Hold dumbbells at shoulder level.",
      "Press the weights up until your arms are straight.",
      "Slowly lower them back to the starting position."
    ],
    tips: ["Don't let the dumbbells clank at the top.", "Keep your feet flat on the floor."],
    sets: "3", reps: "12", duration: "30 Minutes"
  },
  {
    id: 3, name: "Push-Up", category: "Chest", equipment: "Bodyweight", difficulty: "Beginner",
    videoId: "IODxDxX7oi4", image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000",
    description: "A classic bodyweight exercise for chest, core, and triceps.",
    muscles: ["Pectoralis Major", "Core", "Triceps"],
    instructions: [
      "Start in a high plank position.",
      "Lower your body until your chest nearly touches the floor.",
      "Push back up to the starting position.",
      "Keep your core tight throughout the movement."
    ],
    tips: ["Keep your elbows at a 45-degree angle.", "Squeeze your glutes for stability."],
    sets: "3", reps: "15", duration: "15 Minutes"
  }
];

const categories = ["Chest", "Back", "Legs", "Shoulders", "Arms", "Core", "Full Body"];
const equipmentOptions = ["Barbell", "Dumbbell", "Machine", "Cable", "Bodyweight", "Pull Up Bar", "Resistance Band", "Other"];

const normalizeExercise = (exercise) => {
  const instructions = Array.isArray(exercise.instructions) ? exercise.instructions : typeof exercise.instructions === "string" ? exercise.instructions.split("\n").filter(Boolean) : [];
  const muscles = Array.isArray(exercise.muscles) ? exercise.muscles : typeof exercise.muscles === "string" ? exercise.muscles.split(",").map(m => m.trim()).filter(Boolean) : [];
  const tips = Array.isArray(exercise.tips) ? exercise.tips : typeof exercise.tips === "string" ? exercise.tips.split("\n").filter(Boolean) : [];
  return {
    ...exercise, description: exercise.description || "", muscles, instructions, tips,
    sets: exercise.sets || "", reps: exercise.reps || "", duration: exercise.duration || "",
    difficulty: exercise.difficulty || "Beginner", videoId: exercise.videoId || ""
  };
};

const ExerciseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [exercise, setExercise] = useState(null);
  const [editMode, setEditMode] = useState(location.state?.edit === true);
  const [formData, setFormData] = useState(null);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    let storedExercises = [];
    try { 
      storedExercises = JSON.parse(localStorage.getItem("kinetix_exercises") || "[]"); 
    } catch { 
      storedExercises = []; 
    }
    
    const allExercises = [...defaultExercises, ...storedExercises.filter(saved => !defaultExercises.some(item => item.id === saved.id))].map(normalizeExercise);
    
    // URL se ID match karein. Agar nahi mile toh pehli exercise dikhayein.
    const found = id 
      ? allExercises.find(item => String(item.id) === String(id)) 
      : allExercises[0];

    const activeExercise = found || allExercises[0];
    setExercise(activeExercise);

    if (activeExercise) {
      setFormData({
        ...activeExercise,
        muscles: activeExercise.muscles.join(", "),
        instructions: activeExercise.instructions.join("\n"),
        tips: (activeExercise.tips || []).join("\n")
      });
    }
  }, [id]);

  const handleBack = () => navigate("/dashboard/exercises/library");
  const handleChange = (e) => { const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value })); };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) { alert("Exercise name is required."); return; }
    const updatedExercise = {
      ...formData, id: exercise.id, name: formData.name.trim(),
      muscles: formData.muscles.split(",").map(m => m.trim()).filter(Boolean),
      instructions: formData.instructions.split("\n").map(step => step.trim()).filter(Boolean),
      tips: formData.tips.split("\n").map(t => t.trim()).filter(Boolean),
      description: formData.description.trim(), videoId: formData.videoId.trim()
    };
    let storedExercises = [];
    try { storedExercises = JSON.parse(localStorage.getItem("kinetix_exercises") || "[]"); } catch { storedExercises = []; }
    const exists = storedExercises.some(item => String(item.id) === String(exercise.id));
    if (exists) { storedExercises = storedExercises.map(item => String(item.id) === String(exercise.id) ? updatedExercise : item); }
    else { storedExercises.push(updatedExercise); }
    localStorage.setItem("kinetix_exercises", JSON.stringify(storedExercises));
    setExercise(normalizeExercise(updatedExercise));
    setFormData({ ...updatedExercise, muscles: updatedExercise.muscles.join(", "), instructions: updatedExercise.instructions.join("\n"), tips: updatedExercise.tips.join("\n") });
    setEditMode(false); setSavedMessage(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this exercise?")) return;
    let storedExercises = [];
    try { storedExercises = JSON.parse(localStorage.getItem("kinetix_exercises") || "[]"); } catch { storedExercises = []; }
    storedExercises = storedExercises.filter(item => String(item.id) !== String(exercise.id));
    const deletedDefault = defaultExercises.find(item => String(item.id) === String(exercise.id));
    if (deletedDefault) {
      const existing = storedExercises.some(item => String(item.id) === String(exercise.id));
      if (!existing) { storedExercises.push({ ...deletedDefault, deleted: true }); }
    }
    localStorage.setItem("kinetix_exercises", JSON.stringify(storedExercises));
    navigate("/dashboard/exercises/library");
  };

  if (!exercise || !formData) {
    return (
      <div className="exdet-container">
        <button className="exdet-back-btn" onClick={handleBack}><ArrowLeft size={18} /> Back to Library</button>
        <div className="exdet-not-found">
          <Dumbbell size={45} /><h2>Loading Exercise...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="exdet-container">
      <div className="exdet-topbar">
        <button className="exdet-back-btn" onClick={handleBack}><ArrowLeft size={18} /> Back to Library</button>
        <div className="exdet-top-actions">
          {!editMode ? (
            <>
              <button className="exdet-edit-btn" onClick={() => setEditMode(true)}><Pencil size={17} /> Edit Exercise</button>
              <button className="exdet-delete-btn" onClick={handleDelete}><Trash2 size={17} /> Delete</button>
            </>
          ) : (
            <>
              <button className="exdet-cancel-btn" onClick={() => { setFormData({ ...exercise, muscles: exercise.muscles.join(", "), instructions: exercise.instructions.join("\n"), tips: (exercise.tips || []).join("\n") }); setEditMode(false); }}><X size={17} /> Cancel</button>
              <button className="exdet-save-btn" onClick={handleSave}><Save size={17} /> Save Changes</button>
            </>
          )}
        </div>
      </div>

      {savedMessage && (<div className="exdet-success"><CheckCircle size={19} /> Exercise updated successfully!</div>)}

      {editMode ? (
        <form className="exdet-edit-form" onSubmit={handleSave}>
          <div className="exdet-form-heading">
            <div><h1>Edit Exercise Details</h1><p>Update the exercise information below.</p></div>
            <Pencil size={27} />
          </div>
          <div className="exdet-form-grid">
            <div className="exdet-field"><label>Exercise Name *</label><input name="name" value={formData.name} onChange={handleChange} required /></div>
            <div className="exdet-field"><label>Category</label><select name="category" value={formData.category} onChange={handleChange}>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
            <div className="exdet-field"><label>Equipment</label><select name="equipment" value={formData.equipment} onChange={handleChange}>{equipmentOptions.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
            <div className="exdet-field"><label>Target Muscles</label><input name="muscles" value={formData.muscles} onChange={handleChange} placeholder="Chest, Triceps" /></div>
            <div className="exdet-field"><label>Sets</label><input name="sets" value={formData.sets} onChange={handleChange} placeholder="3" /></div>
            <div className="exdet-field"><label>Repetitions</label><input name="reps" value={formData.reps} onChange={handleChange} placeholder="12" /></div>
            <div className="exdet-field"><label>Duration</label><input name="duration" value={formData.duration} onChange={handleChange} placeholder="30 Minutes" /></div>
            <div className="exdet-field"><label>Difficulty</label><select name="difficulty" value={formData.difficulty} onChange={handleChange}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
            <div className="exdet-field exdet-full"><label>YouTube Video ID</label><input name="videoId" value={formData.videoId} onChange={handleChange} placeholder="e.g. IODxDxX7oi4" /></div>
            <div className="exdet-field exdet-full"><label>Image URL</label><input name="image" type="url" value={formData.image} onChange={handleChange} placeholder="Paste image URL" />{formData.image && (<img src={formData.image} className="exdet-image-preview" alt="Preview" />)}</div>
            <div className="exdet-field exdet-full"><label>Description</label><textarea name="description" value={formData.description} onChange={handleChange} rows="4" /></div>
            <div className="exdet-field exdet-full"><label>Instructions (Each step on a new line)</label><textarea name="instructions" value={formData.instructions} onChange={handleChange} rows="7" placeholder={"Step 1\nStep 2\nStep 3"} /></div>
            
            {/* NEW TIPS FIELD */}
            <div className="exdet-field exdet-full"><label>Tips (Each tip on a new line)</label><textarea name="tips" value={formData.tips} onChange={handleChange} rows="4" placeholder={"Tip 1\nTip 2"} /></div>
          
          </div>
          <div className="exdet-form-footer">
            <button type="button" className="exdet-cancel-btn" onClick={() => setEditMode(false)}>Cancel</button>
            <button type="submit" className="exdet-save-btn"><Save size={18} /> Save Changes</button>
          </div>
        </form>
      ) : (
        <div className="exdet-screenshot-layout">
          
          {/* LEFT SIDE */}
          <div className="exdet-screenshot-left">
            {exercise.videoId ? (
              <div className="exdet-video-wrapper">
                <iframe width="100%" height="340" src={`https://www.youtube.com/embed/${exercise.videoId}`} title={exercise.name} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
            ) : (
              <div className="exdet-image-wrapper">
                <img src={exercise.image} alt={exercise.name} className="exdet-image" />
              </div>
            )}
            <h1 className="exdet-main-title">{exercise.name}</h1>
            <p className="exdet-main-desc">{exercise.description || "No description available."}</p>
            <div className="exdet-cards-row">
              <div className="exdet-info-card"><Target size={20} /><div><span>Target Muscles</span><strong>{exercise.muscles.join(", ")}</strong></div></div>
              <div className="exdet-info-card"><Dumbbell size={20} /><div><span>Equipment</span><strong>{exercise.equipment}</strong></div></div>
              <div className="exdet-info-card"><Activity size={20} /><div><span>Type</span><strong>{exercise.difficulty}</strong></div></div>
            </div>
          </div>

          {/* RIGHT SIDE: DO ALAG CARDS */}
          <div className="exdet-screenshot-right">
            
            {/* CARD 1: HOW TO PERFORM */}
            <div className="exdet-how-to-box">
              <h2>How to perform it</h2>
              <div className="exdet-steps">
                {exercise.instructions.length > 0 ? (
                  exercise.instructions.map((step, index) => (
                    <div className="exdet-step" key={index}>
                      <span className="exdet-step-num">{index + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))
                ) : (<p>No instructions available.</p>)}
              </div>
            </div>

            {/* CARD 2: TIPS */}
            <div className="exdet-tips-box">
              <h2>Tips</h2>
              <div className="exdet-tips-list">
                {exercise.tips && exercise.tips.length > 0 ? (
                  exercise.tips.map((tip, index) => (
                    <div className="exdet-tip" key={index}>
                      <div className="exdet-tip-icon"><Lightbulb size={18} /></div>
                      <p>{tip}</p>
                    </div>
                  ))
                ) : (<p>No tips available.</p>)}
              </div>
              <div className="exdet-tips-footer">
                <span>ⓘ</span> General form cues for a demo template — not individual training or medical advice.
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default ExerciseDetail;