import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";

export default function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  // 🔥 ADMIN SAFETY
  if (user.role === "admin") {
    return <Navigate to="/admin/home" />;
  }

  return children;
}
