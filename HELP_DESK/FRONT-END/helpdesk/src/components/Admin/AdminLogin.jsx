import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/api';

export default function AdminLogin() {
  // ===================== STATE VARIABLES ===========================
  const [email, setEmail] = useState('');      // Admin email input
  const [password, setPassword] = useState(''); // Admin password input
  const [error, setError] = useState('');       // Error message display
  const navigate = useNavigate();

  // ===================== HANDLE FORM SUBMIT ========================
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    // Simple admin credentials check
    if (email === 'admin@helpdesk.com' && password === 'Admin@123') {
      localStorage.setItem('admin', 'true'); // Set login flag
      navigate('/admin/dashboard');          // Redirect to dashboard
    } else {
      setError('Invalid credentials');       // Show error message
    }
  }

  // ===================== RENDER COMPONENT ==========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-96">
        {/* Form Title */}
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

        {/* Display error message */}
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 mb-4 w-full rounded"
        />

        {/* Password input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 mb-4 w-full rounded"
        />

        {/* Submit button */}
        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 rounded w-full"
        >
          Login
        </button>
      </form>
    </div>
  );
}
