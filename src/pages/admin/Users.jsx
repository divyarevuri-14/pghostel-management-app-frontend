import AdminLayout from "../../components/layout/AdminLayout";

export default function Users() {
  return (
    <AdminLayout>
      <h1 className="text-xl font-bold mb-4">Hostel Members</h1>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Room</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-center border-t">
            <td className="p-3">Ravi</td>
            <td>ravi@gmail.com</td>
            <td>101</td>
          </tr>
        </tbody>
      </table>
    </AdminLayout>
  );
}
