// src/components/ProtectedAdminRoute.jsx
import { Navigate } from 'react-router-dom';

export default function ProtectedAdminRoute({ children }) {
  // ================== CHECK ADMIN ==================
  const admin = JSON.parse(localStorage.getItem('admin')); // Get admin status from localStorage

  // If not admin, redirect to admin login page
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  // ================== RENDER ==================
  // If admin, render the protected admin component
  return children;
}
