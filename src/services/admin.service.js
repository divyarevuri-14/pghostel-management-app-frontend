import api from "./api";

export const getAdminDashboard = () => api.get("/admin/dashboard");
export const getUsers = () => api.get("/admin/users");
export const getRooms = () => api.get("/admin/rooms");
export const getPayments = () => api.get("/admin/payments");
export const getComplaints = () => api.get("/admin/complaints");
