
// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children, allowedRoles }) {
//   const token = localStorage.getItem("access_token");
//   const userRole = localStorage.getItem("user_role");

//   // Redirect users who are not logged in
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   // Check whether the user's role is permitted
//   if (allowedRoles && !allowedRoles.includes(userRole)) {
//     if (userRole === "Admin") {
//       return <Navigate to="/admin-dashboard" replace />;
//     }

//     if (userRole === "Teacher") {
//       return <Navigate to="/" replace />;
//     }

//     if (userRole === "Student") {
//       return <Navigate to="/student-dashboard" replace />;
//     }
//     if (userRole === "Teacher") return <Navigate to="/teacher-dashboard" replace />;

//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

// export default ProtectedRoute;



import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("access_token");
  const userRole = localStorage.getItem("user_role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    if (userRole === "Admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }

    if (userRole === "Teacher") {
      return <Navigate to="/teacher-dashboard" replace />;
    }

    if (userRole === "Student") {
      return <Navigate to="/student-dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
