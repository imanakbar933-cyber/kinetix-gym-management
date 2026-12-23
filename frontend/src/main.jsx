import React, { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate
} from "react-router-dom";

// GLOBAL CSS
import "./styles/index.css";
import "./styles/global.css";

// INTRO COMPONENT
import KinetixIntro from "./components/public/home/KinetixIntro";

// COMMON COMPONENTS
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import UserProfile from "./components/layout/UserProfile";
import TrainerProfile from "./components/layout/TrainerProfile";
import ScrollToTop from "./components/common/ScrollToTop";

// PUBLIC WEBSITE PAGES
import Home from "./pages/public/App";
import GymHome from "./pages/public/GymHome";
import About from "./pages/public/About";
import FaqPage from "./pages/public/FaqPage";
import ClassroomPage from "./pages/public/ClassroomPage";
import Team from "./pages/public/Team";
import GalleryPage from "./pages/public/GalleryPage";
import ClassDetail from "./pages/public/ClassDetail";
import Contact from "./pages/public/Contact";
import TeamMember1 from "./pages/public/TeamMember1";
import SchedulePage from "./pages/public/SchedulePage";

// PUBLIC COMPONENTS
import MembershipPlans from "./components/public/membership/MembershipPlans";
import ServiceDetail from "./components/public/services/ServiceDetail";

// AUTH PAGES
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";

// ADMIN DASHBOARD
import DashboardPage from "./pages/admin/DashboardPage";

// ========================================
// MAIN APP LAYOUT
// ========================================

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // STARTUP INTRO ON HOME REFRESH
  const [showStartupIntro, setShowStartupIntro] = useState(
    () => window.location.pathname === "/"
  );

  // HOME CLICK INTRO
  const [showHomeIntro, setShowHomeIntro] = useState(false);

  const introTimer = React.useRef(null);

  // ========================================
  // PLAY INTRO
  // ========================================

  const playIntro = () => {
    clearTimeout(introTimer.current);

    setShowStartupIntro(false);
    setShowHomeIntro(true);

    introTimer.current = setTimeout(() => {
      setShowHomeIntro(false);
    }, 4000);
  };

  // ========================================
  // STARTUP INTRO TIMER
  // ========================================

  useEffect(() => {
    if (!showStartupIntro) return;

    introTimer.current = setTimeout(() => {
      setShowStartupIntro(false);
    }, 4000);

    return () => clearTimeout(introTimer.current);
  }, [showStartupIntro]);

  // ========================================
  // LISTEN TO NAVBAR HOME EVENT
  // ========================================

  useEffect(() => {
    const handleHomeAnimation = () => {
      playIntro();
    };

    window.addEventListener(
      "triggerHomeAnimation",
      handleHomeAnimation
    );

    return () => {
      window.removeEventListener(
        "triggerHomeAnimation",
        handleHomeAnimation
      );

      clearTimeout(introTimer.current);
    };
  }, []);

  // ========================================
  // AUTH PAGES
  // ========================================

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  // ========================================
  // DASHBOARD PAGES
  // ========================================

  const isDashboard =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/members") ||
    location.pathname.startsWith("/attendance") ||
    location.pathname.startsWith("/workouts") ||
    location.pathname.startsWith("/diet") ||
    location.pathname.startsWith("/batch-schedule") ||
    location.pathname.startsWith("/billing") ||
    location.pathname.startsWith("/reports") ||
    location.pathname.startsWith("/settings") ||
    location.pathname.startsWith("/locker-management") ||
    location.pathname.startsWith("/schedule") ||
    location.pathname.startsWith("/profile") ||
    location.pathname.startsWith("/trainer-profile");

  const isPlansPage = location.pathname === "/plans";

  // ========================================
  // INTRO DISPLAY
  // ========================================

  if (showStartupIntro || showHomeIntro) {
    return <KinetixIntro key={showHomeIntro ? "home-intro" : "startup-intro"} />;
  }

  // ========================================
  // ADMIN DASHBOARD ROUTES
  // ========================================

  if (isDashboard) {
    return (
      <Routes>
        <Route
          path="/dashboard"
          element={<DashboardPage page="dashboard" />}
        />

        <Route
          path="/members"
          element={<DashboardPage page="members" />}
        />

        <Route
          path="/attendance"
          element={<DashboardPage page="attendance" />}
        />

        <Route
          path="/batch-schedule"
          element={<DashboardPage page="batch-schedule" />}
        />

        <Route
          path="/workouts"
          element={<DashboardPage page="workouts" />}
        />

        <Route
          path="/diet"
          element={<DashboardPage page="diet" />}
        />

        <Route
          path="/schedule"
          element={<DashboardPage page="schedule" />}
        />

        <Route
          path="/dashboard/trainers"
          element={<DashboardPage page="trainers" />}
        />

        {/* ===== POINT OF SALE ===== */}
        <Route
          path="/billing"
          element={<DashboardPage page="billing" />}
        />

        <Route
          path="/billing/products"
          element={<DashboardPage page="pos-products" />}
        />

        <Route
          path="/billing/customers"
          element={<DashboardPage page="pos-customers" />}
        />

        <Route
          path="/billing/vendors"
          element={<DashboardPage page="pos-vendors" />}
        />

        <Route
          path="/billing/bills"
          element={<DashboardPage page="pos-bills" />}
        />

        <Route
          path="/billing/invoices"
          element={<DashboardPage page="pos-invoices" />}
        />

        <Route
          path="/billing/expenses"
          element={<DashboardPage page="pos-expenses" />}
        />

        <Route
          path="/reports"
          element={<DashboardPage page="reports" />}
        />

        <Route
          path="/settings"
          element={<DashboardPage page="settings" />}
        />

        <Route
          path="/dashboard/staff"
          element={<DashboardPage page="staff" />}
        />

        <Route
          path="/locker-management"
          element={<DashboardPage page="locker-management" />}
        />

        <Route
          path="/dashboard/services"
          element={<DashboardPage page="services" />}
        />

        <Route
          path="/dashboard/exercises/library"
          element={<DashboardPage page="exercise-library" />}
        />

        <Route
          path="/dashboard/exercises/details"
          element={<DashboardPage page="exercise-detail" />}
        />

        <Route
          path="/dashboard/exercises/details/:id"
          element={<DashboardPage page="exercise-detail" />}
        />

        <Route
          path="/dashboard/user-management/roles"
          element={<DashboardPage page="user-management-roles" />}
        />

        <Route
          path="/dashboard/user-management/users"
          element={<DashboardPage page="user-management-users" />}
        />

        <Route path="/profile" element={<UserProfile />} />
        <Route path="/trainer-profile" element={<TrainerProfile />} />
      </Routes>
    );
  }

  // ========================================
  // MAIN WEBSITE LAYOUT
  // ========================================

  return (
    <>
      <ScrollToTop />

      {!isAuthPage && <Navbar />}

      <div
        className="main-content-layout"
        style={{
          paddingTop: isAuthPage || isPlansPage ? "0" : "0px",
          transition: "padding-top 0.3s ease"
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/gym-home" element={<GymHome />} />

          <Route path="/team" element={<Team />} />

          <Route
            path="/team/:memberId"
            element={<TeamMember1 />}
          />

          <Route path="/faqpage" element={<FaqPage />} />

          <Route
            path="/ClassroomPage"
            element={<ClassroomPage />}
          />

          <Route
            path="/class-detail/:classId"
            element={<ClassDetail />}
          />

          <Route path="/GalleryPage" element={<GalleryPage />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/schedules" element={<SchedulePage />} />

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<SignUp />} />

          <Route path="/trainers" element={<Team />} />

          <Route
            path="/plans"
            element={
              <div className="plans-page-wrapper">
                <div className="plans-hero-section">
                  <div className="plans-hero-content">
                    <h1>MEMBERSHIP</h1>
                  </div>
                </div>

                <div className="plans-content-container">
                  <MembershipPlans />
                </div>
              </div>
            }
          />

          <Route
            path="/services/:slug"
            element={<ServiceDetail />}
          />
        </Routes>
      </div>

      {!isAuthPage && <Footer />}
    </>
  );
}

// ========================================
// ROOT RENDER
// ========================================

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  </StrictMode>
);