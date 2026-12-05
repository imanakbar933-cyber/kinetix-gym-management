// src/pages/ClassroomPage.jsx

import React from "react";
import ClassroomHero from "../../components/public/classes/ClassroomHero";
import ClassroomContent from "../../components/public/classes/ClassroomContent";
import  Classroom from "../../components/public/classes/Classroom"; 


const ClassroomPage = () => {
  return (
    <div>
      {/* ✅ Classroom Hero */}
      <ClassroomHero />
      <ClassroomContent  /> 
      <Classroom />
       
    </div>
  );
};

export default ClassroomPage;