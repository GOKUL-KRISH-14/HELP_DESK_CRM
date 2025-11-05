import { Link } from 'react-router-dom';
import { FaTicketAlt, FaUserShield, FaUserCog } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-r from-indigo-100 to-purple-200 flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-lg">
          Welcome to Help Desk
        </h1>
        <p className="text-lg text-gray-700">
          Manage tickets, users, and support requests efficiently and easily.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-6 mb-12">
        <Link
          to="/login"
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300"
        >
          <FaUserShield /> User Login
        </Link>
        <Link
          to="/register"
          className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-600 transition duration-300"
        >
          <FaTicketAlt /> Register
        </Link>
        <Link
          to="/admin/login"
          className="flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-red-600 transition duration-300"
        >
          <FaUserCog /> Admin Login
        </Link>
      </div>

      {/* Features Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
          <FaTicketAlt className="text-indigo-500 text-4xl mb-4 mx-auto" />
          <h3 className="font-bold text-xl mb-2">Easy Ticket Management</h3>
          <p className="text-gray-600">Create, update, and track tickets with ease.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
          <FaUserShield className="text-green-500 text-4xl mb-4 mx-auto" />
          <h3 className="font-bold text-xl mb-2">Secure Access</h3>
          <p className="text-gray-600">Your data and tickets are safe and protected.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
          <FaTicketAlt className="text-purple-500 text-4xl mb-4 mx-auto" />
          <h3 className="font-bold text-xl mb-2">Fast Response</h3>
          <p className="text-gray-600">Admins and support staff respond quickly to requests.</p>
        </div>
      </div>
    </div>
  );
}
