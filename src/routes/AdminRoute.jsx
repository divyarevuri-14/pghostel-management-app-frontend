import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function AdminRoute({ children }) {
  const { token, role } = useAuthStore();

  if (!token) return <Navigate to="/login" />;
  if (role !== "ADMIN") return <Navigate to="/unauthorized" />;

  return children;
}
