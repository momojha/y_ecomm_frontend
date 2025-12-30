// import React from "react";
// import { Navigate } from "react-router-dom";

// export default function AdminPrivateRoute({ children }) {
//   const token = localStorage.getItem("adminToken");
//   if (!token) return <Navigate to="/admin" replace />;
//   return children;
// }

import { Navigate, useLocation } from "react-router-dom";

export default function AdminPrivateRoute({ children }) {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/admin" state={{ from: location }} />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/home" />;
  }

  return children;
}
