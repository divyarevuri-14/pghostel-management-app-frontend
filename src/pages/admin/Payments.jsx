import AdminLayout from "../../components/layout/AdminLayout";
import PaymentCard from "../../components/cards/PaymentCard";

export default function Payments() {
  return (
    <AdminLayout>
      <h1 className="text-xl font-bold mb-4">All Payments</h1>

      <div className="space-y-4">
        <PaymentCard amount="8000" date="Jan 10, 2026" status="PAID" />
        <PaymentCard amount="8000" date="Feb 10, 2026" status="PENDING" />
      </div>
    </AdminLayout>
  );
}
