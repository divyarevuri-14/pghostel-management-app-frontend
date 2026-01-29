import api from "./api";

export const getUserDashboard = () => api.get("/user/dashboard");
export const getMyPayments = () => api.get("/payments/my");
export const getMyComplaints = () => api.get("/complaints/my");
export const createComplaint = (data) => api.post("/complaints", data);
