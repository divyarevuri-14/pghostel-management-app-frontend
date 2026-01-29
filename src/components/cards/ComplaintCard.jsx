export default function ComplaintCard({ title, status }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="font-semibold">{title}</p>
      <p className="text-sm text-gray-500 mt-1">Status: {status}</p>
    </div>
  );
}
