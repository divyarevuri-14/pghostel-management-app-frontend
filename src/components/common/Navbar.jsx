import { useAuthStore } from "../../store/authStore";

export default function Navbar() {
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold">PG Hostel</h1>
      <button onClick={logout} className="text-red-600">
        Logout
      </button>
    </div>
  );
}
