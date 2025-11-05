import { useEffect, useState } from 'react';
import API from '../../api/api';

export default function UsersList() {
  // ===================== STATE ===========================
  const [users, setUsers] = useState([]); // Store users fetched from API

  // ===================== FETCH USERS =====================
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get('/users'); // Fetch users from backend
        setUsers(res.data);                  // Set users in state
      } catch (err) {
        console.error('Failed to fetch users:', err);
      }
    };
    fetchUsers();
  }, []);

  // ===================== RENDER COMPONENT =================
  return (
    <div className="p-6 bg-white rounded shadow max-w-3xl mx-auto mt-10">
      {/* Heading */}
      <h2 className="text-xl font-bold mb-4">Users</h2>

      {/* Users Table */}
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
