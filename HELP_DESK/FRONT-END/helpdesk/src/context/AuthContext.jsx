// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from 'react';

// ================== CREATE CONTEXT ==================
export const AuthContext = createContext();

// ================== PROVIDER COMPONENT ==================
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Store logged-in user info

  // ================== INITIALIZE USER ==================
  useEffect(() => {
    const storedUser = localStorage.getItem('user'); // Check localStorage
    if (storedUser) setUser(JSON.parse(storedUser)); // Set user if found
  }, []);

  // ================== LOGIN FUNCTION ==================
  const login = (userData, token) => {
    localStorage.setItem('user', JSON.stringify(userData)); // Save user info
    localStorage.setItem('token', token);                   // Save token
    setUser(userData);                                      // Update state
  };

  // ================== LOGOUT FUNCTION ==================
  const logout = () => {
    localStorage.removeItem('user'); // Remove user info
    localStorage.removeItem('token'); // Remove token
    setUser(null);                    // Reset state
  };

  // ================== PROVIDE CONTEXT ==================
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
