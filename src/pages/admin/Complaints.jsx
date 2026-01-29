import AdminLayout from "../../components/layout/AdminLayout";
import ComplaintCard from "../../components/cards/ComplaintCard";

export default function Complaints() {
  return (
    <AdminLayout>
      <h1 className="text-xl font-bold mb-4">Complaints</h1>

      <div className="space-y-4">
        <ComplaintCard title="Water Issue" status="OPEN" />
        <ComplaintCard title="Electricity" status="RESOLVED" />
      </div>
    </AdminLayout>
  );
}
