import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import DashboardNavbar from "../../components/layout/dashboard/DashboardNavbar";
import DashboardSidebar from "../../components/layout/dashboard/DashboardSidebar";

// ADMIN PAGES
import SettingsPage from "./SettingsPage";
import DashboardHome from "../../components/admin/dashboard/DashboardHome";
import ReportsPage from "./ReportsPage";
import MembersList from "../../components/admin/members/MembersList";
import BatchSchedule from "./BatchSchedule";
import PointOfSale from "./PointOfSale";
import TrainerManagement from "./TrainerManagement";
import DashboardServices from "../../components/admin/dashboard/DashboardServices";
import Staff from "./Staff";
import WorkoutPlans from "./WorkoutPlans";
import DietPlans from "./DietPlans";
import LockerManagement from "./LockerManagement";

// ===== EXERCISE COMPONENTS =====
import ExerciseLibrary from "./ExerciseLibrary";
import ExerciseDetail from "./ExerciseDetail";

// ===== NEW: ATTENDANCE =====
import Attendance from "./Attendance";

// ===== NEW: ALL PRODUCTS (Point of Sale) =====
import AllProducts from "./AllProducts";

// ===== NEW: CUSTOMER (Point of Sale) =====
import Customer from "./Customer";
// ==========================================
import RolesManagement from "./RolesManagement";
import UsersManagement from "./UsersManagement";
// ===== NEW: VENDOR (Point of Sale) =====
import Vendor from "./Suppliers";

import TotalBills from "./Total-Bills";
import Invoices from "./Invoices";

// ===== NEW: EXPENSES (Point of Sale) =====
import Expenses from "./Expenses";

// ===== NEW: ADD / EDIT EXPENSE =====
import AddExpense from "./AddExpense";

import "./DashboardPage.css";

// ======================================================
// DEFAULT APPEARANCE
// ======================================================

const DEFAULT_APPEARANCE = {
  theme: "dark",
  accent: "#03ea04",
  compact: false,
  animations: true,
};

const MIN_WIDTH = 220;
const MAX_WIDTH = 380;
const DEFAULT_WIDTH = 280;
const MIN_HEIGHT = 500;

// ======================================================
// INLINE PLACEHOLDER PAGES
// ======================================================

const InlinePlaceholder = ({ title }) => (
  <div className="dashboard-placeholder">
    <h1>{title}</h1>
    <p>This page is under construction. 🚧</p>
  </div>
);

const Attendance = () => <InlinePlaceholder title="Attendance" />;


// ===== Point of Sale sub-pages (baaki placeholders) =====
const AllBills = () => <InlinePlaceholder title="All Bills" />;

// ======================================================
// DASHBOARD PAGE
// ======================================================

const DashboardPage = ({ page }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = Number(
      localStorage.getItem("kinetix_sidebar_width")
    );
    return saved >= MIN_WIDTH && saved <= MAX_WIDTH
      ? saved
      : DEFAULT_WIDTH;
  });

  const [sidebarHeight, setSidebarHeight] = useState(() => {
    const saved = Number(
      localStorage.getItem("kinetix_sidebar_height")
    );
    return saved >= MIN_HEIGHT ? saved : window.innerHeight;
  });

  const isResizingWidth = useRef(false);
  const isResizingHeight = useRef(false);

  const [appearance, setAppearance] = useState(() => {
    try {
      const saved = localStorage.getItem("kinetix_appearance");
      return saved
        ? { ...DEFAULT_APPEARANCE, ...JSON.parse(saved) }
        : { ...DEFAULT_APPEARANCE };
    } catch {
      return { ...DEFAULT_APPEARANCE };
    }
  });

  useEffect(() => {
    const loadAppearance = () => {
      try {
        const saved = localStorage.getItem("kinetix_appearance");
        setAppearance(
          saved
            ? { ...DEFAULT_APPEARANCE, ...JSON.parse(saved) }
            : { ...DEFAULT_APPEARANCE }
        );
      } catch (error) {
        console.error("Appearance loading error:", error);
        setAppearance({ ...DEFAULT_APPEARANCE });
      }
    };

    window.addEventListener("appearanceUpdated", loadAppearance);
    window.addEventListener("storage", loadAppearance);

    return () => {
      window.removeEventListener("appearanceUpdated", loadAppearance);
      window.removeEventListener("storage", loadAppearance);
    };
  }, []);

  const handleWidthMouseDown = useCallback(() => {
    isResizingWidth.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  const handleHeightMouseDown = useCallback(() => {
    isResizingHeight.current = true;
    document.body.style.cursor = "row-resize";
    document.body.style.userSelect = "none";
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (isResizingWidth.current) {
        const newWidth = Math.min(
          MAX_WIDTH,
          Math.max(MIN_WIDTH, event.clientX)
        );
        setSidebarWidth(newWidth);
      }
      if (isResizingHeight.current) {
        const newHeight = Math.min(
          window.innerHeight,
          Math.max(MIN_HEIGHT, event.clientY)
        );
        setSidebarHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      if (isResizingWidth.current) {
        isResizingWidth.current = false;
        setSidebarWidth((currentWidth) => {
          localStorage.setItem(
            "kinetix_sidebar_width",
            String(currentWidth)
          );
          return currentWidth;
        });
      }
      if (isResizingHeight.current) {
        isResizingHeight.current = false;
        setSidebarHeight((currentHeight) => {
          localStorage.setItem(
            "kinetix_sidebar_height",
            String(currentHeight)
          );
          return currentHeight;
        });
      }
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(
        "kinetix_sidebar_width",
        String(sidebarWidth)
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [sidebarWidth]);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(
        "kinetix_sidebar_height",
        String(sidebarHeight)
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [sidebarHeight]);

  const toggleSidebar = () => {
    setIsSidebarOpen((previous) => !previous);
  };

  const Placeholder = ({ title }) => (
    <div className="dashboard-placeholder">
      <h1>{title}</h1>
      <p>This page is under construction. 🚧</p>
    </div>
  );

  const renderContent = () => {
    switch (page) {
      case "dashboard":
        return <DashboardHome />;

      case "members":
        return <MembersList />;

      case "attendance":
        return <Attendance />;

      case "batch-schedule":
      case "schedule":
        return <BatchSchedule />;

      case "reports":
        return <ReportsPage />;

      case "billing":
        return <PointOfSale />;

      // ==========================================
      // POINT OF SALE → SUB PAGES
      // ==========================================
      case "pos-products":
        return <AllProducts />;

      case "pos-customers":
        return <Customer />;

      case "pos-Suppliers":
        return <Vendor />;

      case "pos-bills":
        return <TotalBills />;

      case "pos-invoices":
        return <Invoices />;

      case "pos-expenses":
        return <Expenses />;

      // ===== NEW: ADD / EDIT EXPENSE =====
      case "pos-add-expense":
        return <AddExpense />;

      case "pos-edit-expense":
        return <AddExpense />;

      case "settings":
        return <SettingsPage />;

      case "trainers":
        return <TrainerManagement />;

      case "workouts":
        return <WorkoutPlans />;

      case "diet":
        return <DietPlans />;

      case "services":
        return <DashboardServices />;

      case "staff":
        return <Staff />;

      case "locker-management":
        return <LockerManagement />;

      case "exercise-library":
        return <ExerciseLibrary />;

      case "exercise-detail":
        return <ExerciseDetail />;

     case "user-management-roles":
    return <RolesManagement />;

  case "user-management-users":
  return <UsersManagement />;
      default:
        return <Placeholder title="Page Not Found" />;
    }
  };

  const isLight = appearance.theme === "light";
  const themeClass = isLight ? "dashboard-light" : "dashboard-dark";
  const compactClass = appearance.compact ? "dashboard-compact" : "";
  const animClass = appearance.animations ? "" : "dashboard-no-animations";
  const accentColor = appearance.accent || "#03ea04";

  const themeVariables = {
    "--accent": accentColor,
    "--dash-accent": accentColor,
    "--bg-main": isLight ? "#f4f6f8" : "#050706",
    "--bg-card": isLight ? "#ffffff" : "#111412",
    "--dash-bg": isLight ? "#f4f6f8" : "#050706",
    "--dash-card-bg": isLight ? "#ffffff" : "#1a1a1a",
    "--dash-sidebar-bg": isLight ? "#ffffff" : "#0a0d0b",
    "--dash-navbar-bg": isLight ? "#ffffff" : "#0a0d0b",
    "--text-main": isLight ? "#111827" : "#ffffff",
    "--text-muted": isLight ? "#6b7280" : "#888888",
    "--dash-text": isLight ? "#111827" : "#ffffff",
    "--dash-text-muted": isLight ? "#6b7280" : "rgba(255,255,255,0.6)",
    "--dash-muted": isLight ? "#6b7280" : "#888888",
    "--dash-input-bg": isLight ? "#f3f4f6" : "#050706",
    "--dash-control-bg": isLight ? "#ffffff" : "transparent",
    "--dash-shortcut-bg": isLight ? "#ffffff" : "rgba(255,255,255,0.05)",
    "--dash-tooltip-bg": isLight ? "#111827" : "#111111",
    "--dash-tooltip-text": "#ffffff",
    "--dash-modal-bg": isLight ? "#ffffff" : "#101410",
    "--border-color": isLight ? "#e5e7eb" : "rgba(255,255,255,0.08)",
    "--dash-border": isLight ? "#e5e7eb" : "rgba(255,255,255,0.08)",
    "--dash-sidebar-width": appearance.compact ? "240px" : `${sidebarWidth}px`,
    "--dash-sidebar-height": `${sidebarHeight}px`,
  };

  return (
    <div
      className={`dashboard-layout ${themeClass} ${compactClass} ${animClass}`}
      style={themeVariables}
    >
      <DashboardSidebar
        isOpen={isSidebarOpen}
        onResizeStart={handleWidthMouseDown}
        onHeightResizeStart={handleHeightMouseDown}
      />

      <DashboardNavbar
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      <main
        className={`dashboard-content ${isSidebarOpen ? "shifted" : ""}`}
      >
        {renderContent()}
      </main>
    </div>
  );
};

export default DashboardPage;