// src/components/ProtectedRoute.jsx
import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  // ================== CONTEXT ==================
  const { user } = useContext(AuthContext); // Get the currently logged-in user
  const location = useLocation();           // To remember the page user tried to access

  // ================== REDIRECT ==================
  if (!user) {
    // If not logged in, redirect to login and store the attempted path
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // ================== RENDER ===================
  // If user is logged in, render the protected component
  return children;
}
