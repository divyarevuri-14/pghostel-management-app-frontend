import { Routes, Route, Navigate } from "react-router-dom";

/* Auth Pages */
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

/* User Pages */
import UserDashboard from "../pages/user/UserDashboard";
import UserPayments from "../pages/user/Payments";
import UserComplaints from "../pages/user/Complaints";
import UserLogout from "../pages/user/Logout";

/* Admin Pages */
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsers from "../pages/admin/Users";
import AdminRooms from "../pages/admin/Rooms";
import AdminPayments from "../pages/admin/Payments";
import AdminComplaints from "../pages/admin/Complaints";
import AdminReports from "../pages/admin/Reports";
import AdminLogout from "../pages/admin/Logout";

/* Common Pages */
import Unauthorized from "../pages/common/Unauthorized";
import NotFound from "../pages/common/NotFound";

/* Route Guards */
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

/* Auth Store */
import { useAuthStore } from "../store/authStore";

export default function AppRoutes() {
  const { token, role } = useAuthStore();

  return (
    <Routes>
      {/* Root Redirect */}
      <Route
        path="/"
        element={
          token ? (
            role === "ADMIN" ? (
              <Navigate to="/admin/dashboard" />
            ) : (
              <Navigate to="/user/dashboard" />
            )
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ================= USER ROUTES ================= */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/payments"
        element={
          <ProtectedRoute>
            <UserPayments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/complaints"
        element={
          <ProtectedRoute>
            <UserComplaints />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/logout"
        element={
          <ProtectedRoute>
            <UserLogout />
          </ProtectedRoute>
        }
      />

      {/* ================= ADMIN ROUTES ================= */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <AdminUsers />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/rooms"
        element={
          <AdminRoute>
            <AdminRooms />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/payments"
        element={
          <AdminRoute>
            <AdminPayments />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/complaints"
        element={
          <AdminRoute>
            <AdminComplaints />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <AdminRoute>
            <AdminReports />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/logout"
        element={
          <AdminRoute>
            <AdminLogout />
          </AdminRoute>
        }
      />

      {/* ================= COMMON ================= */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}