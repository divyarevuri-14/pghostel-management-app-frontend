import AdminLayout from "../../components/layout/AdminLayout";
import DashboardCard from "../../components/cards/DashboardCard";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard title="Total Users" value="120" />
        <DashboardCard title="Rooms" value="45" />
        <DashboardCard title="Payments" value="₹3,20,000" />
        <DashboardCard title="Complaints" value="6" />
      </div>
    </AdminLayout>
  );
}
