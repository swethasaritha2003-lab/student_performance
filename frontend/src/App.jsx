
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Students from "./pages/Students/Students";
import Teachers from "./pages/Teachers/Teachers";
import Classes from "./pages/Classes/Classes";
import Assignments from "./pages/Assignments/Assignments";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard/TeacherDashboard";
import PredictionHistory from "./pages/PredictionHistory/PredictionHistory";
import TeacherPrediction from "./pages/TeacherDashboard/TeacherPrediction";
import TeacherPredictionHistory from "./pages/TeacherDashboard/TeacherPredictionHistory";
import StudentPredictionHistory from "./pages/StudentDashboard/StudentPredictionHistory";
import ForgotPassword from "./pages/auth/ForgotPassword";
import AcademicDetails from "./pages/TeacherDashboard/AcademicDetails";

// Authentication
import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

        {/* Default Route - Redirect Based on Role */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navigate
                to={
                  localStorage.getItem("user_role") === "Admin"
                    ? "/admin-dashboard"
                    : localStorage.getItem("user_role") === "Teacher"
                    ? "/teacher-dashboard"
                    : "/student-dashboard"
                }
                replace
              />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* Teacher Academic Details */}
<Route
  path="/teacher-academic-details/:studentId"
  element={
    <ProtectedRoute allowedRoles={["Teacher"]}>
      <AcademicDetails />
    </ProtectedRoute>
  }
/>

        {/* Teacher Dashboard */}
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Teacher"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        {/* Teacher Prediction Page */}
<Route
  path="/teacher-prediction/:studentId"
  element={
    <ProtectedRoute allowedRoles={["Teacher"]}>
      <TeacherPrediction />
    </ProtectedRoute>
  }
/>
{/* Teacher Prediction History */}
<Route
  path="/teacher-prediction-history"
  element={
    <ProtectedRoute allowedRoles={["Teacher"]}>
      <TeacherPredictionHistory />
    </ProtectedRoute>
  }
/>

        {/* Student Dashboard */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        {/* Student Prediction History */}
<Route
  path="/student-prediction-history"
  element={
    <ProtectedRoute allowedRoles={["Student"]}>
      <StudentPredictionHistory />
    </ProtectedRoute>
  }
/>
        {/* Admin Management Pages */}
        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Students />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teachers"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Teachers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/classes"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Classes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Assignments />
            </ProtectedRoute>
          }
        />
        {/* Prediction History - Admin Only */}
<Route
  path="/prediction-history"
  element={
    <ProtectedRoute allowedRoles={["Admin"]}>
      <PredictionHistory />
    </ProtectedRoute>
  }
/>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
