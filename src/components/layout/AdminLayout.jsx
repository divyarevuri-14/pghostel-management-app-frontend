import Navbar from "../common/Navbar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow min-h-screen p-4">
          <ul className="space-y-3 font-medium">
            <li>
              <a href="/admin/dashboard" className="block hover:text-blue-600">
                Dashboard
              </a>
            </li>
            <li>
              <a href="/admin/users" className="block hover:text-blue-600">
                Users
              </a>
            </li>
            <li>
              <a href="/admin/rooms" className="block hover:text-blue-600">
                Rooms
              </a>
            </li>
            <li>
              <a href="/admin/payments" className="block hover:text-blue-600">
                Payments
              </a>
            </li>
            <li>
              <a href="/admin/complaints" className="block hover:text-blue-600">
                Complaints
              </a>
            </li>
            <li>
              <a href="/admin/reports" className="block hover:text-blue-600">
                Reports
              </a>
            </li>
            <li>
              <a
                href="/admin/logout"
                className="block text-red-600 hover:text-red-700"
              >
                Logout
              </a>
            </li>
          </ul>
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
