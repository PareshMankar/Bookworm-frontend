import { Navigate } from "react-router-dom";

const getRoleFromToken = () => {
  try {
    const token = sessionStorage.getItem("token");
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch {
    return null;
  }
};

export default function ProtectedRoute({ children, adminOnly = false }) {
  const token = sessionStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (adminOnly) {
    const role = getRoleFromToken();
    if (role !== "ROLE_ADMIN") {
      return <Navigate to="/" />;
    }
  }

  return children;
}