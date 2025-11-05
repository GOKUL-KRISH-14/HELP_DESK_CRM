import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

export default function Register() {
  // ===================== CONTEXT & STATE ===========================
  const { login } = useContext(AuthContext);  // Auth context login function
  const navigate = useNavigate();             // Navigation hook
  const [form, setForm] = useState({ name: '', email: '', password: '' }); // Form state
  const [error, setError] = useState('');    // Error message

  // ===================== HANDLE INPUT CHANGE ========================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ===================== HANDLE FORM SUBMIT ========================
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    try {
      const res = await API.post('/auth/register', form); // API call to register
      login(res.data.user, res.data.token);              // Save user and token in context
      navigate('/dashboard');                             // Redirect to dashboard
    } catch (err) {
      setError(err.response?.data?.message || 'Error registering'); // Show error
    }
  };

  // ===================== RENDER COMPONENT ==========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-green-400 to-blue-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Page Title */}
        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">Register</h2>

        {/* Error Message */}
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {/* Welcome Message */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-lg">
            Welcome to Help Desk
          </h1>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name Input */}
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-400"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-400"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-400"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button className="bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition">
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-4 text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-green-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
