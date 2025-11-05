import { useEffect, useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  // ===================== STATE VARIABLES ===========================
  const [users, setUsers] = useState([]); // List of users
  const [editUserId, setEditUserId] = useState(null); // Currently edited user ID
  const [editName, setEditName] = useState(''); // Edited name
  const [editEmail, setEditEmail] = useState(''); // Edited email
  const navigate = useNavigate();

  // ===================== REDIRECT & FETCH USERS ====================
  useEffect(() => {
    // Check if admin is logged in
    const admin = localStorage.getItem('admin');
    if (!admin) navigate('/admin/login', { replace: true });
    else fetchUsers();

    // Prevent back navigation after logout
    window.history.pushState(null, '', window.location.href);
    window.onpopstate = () => window.history.go(1);
  }, [navigate]);

  // ===================== FETCH USERS ===============================
  const fetchUsers = async () => {
    try {
      const res = await API.get('/users'); // Fetch users from backend
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch users');
    }
  };

  // ===================== DELETE USER ===============================
  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await API.delete(`/users/${id}`);
      fetchUsers(); // Refresh list after deletion
    } catch (err) {
      console.error(err);
      alert('Failed to delete user');
    }
  };

  // ===================== EDIT USER ================================
  const startEdit = (user) => {
    setEditUserId(user._id);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  const cancelEdit = () => {
    setEditUserId(null);
    setEditName('');
    setEditEmail('');
  };

  const saveEdit = async (id) => {
    try {
      await API.put(`/users/${id}`, { name: editName, email: editEmail });
      setEditUserId(null);
      fetchUsers(); // Refresh list after update
    } catch (err) {
      console.error(err);
      alert('Failed to update user');
    }
  };

  // ===================== LOGOUT ===================================
  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin/login', { replace: true });
  };

  // ===================== RENDER ===================================
  return (
    <div className="p-6 min-h-screen bg-gray-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map(u => (
              <tr key={u._id} className={editUserId === u._id ? 'bg-yellow-50' : ''}>
                <td className="px-6 py-4">
                  {editUserId === u._id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    u.name
                  )}
                </td>
                <td className="px-6 py-4">
                  {editUserId === u._id ? (
                    <input
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    u.email
                  )}
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {editUserId === u._id ? (
                    <>
                      <button
                        onClick={() => saveEdit(u._id)}
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(u)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteUser(u._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
