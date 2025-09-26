// src/Router.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import Register from "./pages/Register"; // ✅ fixed import
import Login from "./pages/Login";

// Context
import { useAuth } from "./context/AuthContext";

// ----------------------
// Admin Route Wrapper
// ----------------------
function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    // Show loading UI until Firebase resolves
    return <div className="text-center p-10">Loading...</div>;
  }

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

// ----------------------
// Main Router
// ----------------------
export default function Router() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/signup" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin Protected Route */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      {/* Fallback for 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
