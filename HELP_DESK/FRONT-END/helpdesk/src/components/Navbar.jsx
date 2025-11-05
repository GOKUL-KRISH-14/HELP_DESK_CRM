import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  // ================== CONTEXT & STATE ===================
  const { user, logout } = useContext(AuthContext); // Get user and logout function from context
  const [isOpen, setIsOpen] = useState(false);       // Mobile menu toggle

  // ===================== HANDLERS ======================
  const handleLogout = () => {
    logout();
  };

  // ===================== RENDER ========================
  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="shrink-0">
            <Link className="text-2xl font-bold text-white hover:text-gray-200">
              HelpDesk
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {user && <Link to="/dashboard" className="hover:text-gray-200 transition">Dashboard</Link>}
            {user && <Link to="/tickets/create" className="hover:text-gray-200 transition">Create Ticket</Link>}

            {/* User Info */}
            {user ? (
              <div className="flex items-center space-x-3">
                <FaUserCircle className="text-xl" />
                <span>{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login"></Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-indigo-600 text-white px-2 pt-2 pb-4 space-y-1">
          <Link to="/" className="block px-3 py-2 rounded hover:bg-indigo-500 transition">Home</Link>
          {user && <Link to="/dashboard" className="block px-3 py-2 rounded hover:bg-indigo-500 transition">Dashboard</Link>}
          {user && <Link to="/tickets/create" className="block px-3 py-2 rounded hover:bg-indigo-500 transition">Create Ticket</Link>}
          
          {user ? (
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 rounded bg-red-500 hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="block px-3 py-2 rounded bg-green-500 hover:bg-green-600 transition">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
