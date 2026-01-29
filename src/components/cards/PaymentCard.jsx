export default function PaymentCard({ amount, date, status }) {
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between">
      <div>
        <p className="font-semibold">₹{amount}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
      <span
        className={`px-3 py-1 rounded text-sm ${
          status === "PAID"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {status}
      </span>
    </div>
  );
}
