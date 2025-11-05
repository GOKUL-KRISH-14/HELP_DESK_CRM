import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';

export default function Login() {
  // ===================== CONTEXT & STATE ===========================
  const { login } = useContext(AuthContext);  // Auth context login function
  const navigate = useNavigate();             // Navigation hook
  const [email, setEmail] = useState('');     // Email input
  const [password, setPassword] = useState('');// Password input
  const [error, setError] = useState('');     // Error message display

  // ===================== HANDLE FORM SUBMIT ========================
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    try {
      const res = await API.post('/auth/login', { email, password }); // API call
      login(res.data.user, res.data.token); // Save user and token in context
      navigate('/dashboard');               // Redirect to user dashboard
    } catch (err) {
      setError(err.response?.data?.message || 'Error logging in'); // Show error
    }
  };

  // ===================== RENDER COMPONENT ==========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-500 to-purple-600">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Page Title */}
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">Login</h2>

        {/* Error Message */}
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {/* Welcome Message */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-lg">
            Welcome to Help Desk
          </h1>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              className="pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button className="bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 transition">
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center mt-4 text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-indigo-600 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
