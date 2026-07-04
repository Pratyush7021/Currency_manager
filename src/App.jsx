import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Currencies from "./pages/Currencies";
import AddCurrency from "./pages/AddCurrency";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user } = useAuth();

  return (
    <>
      <NavBar />

      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />

        <Route
          path="/signup"
          element={!user ? <Signup /> : <Navigate to="/dashboard" />}
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/currencies"
          element={
            <ProtectedRoute>
              <Currencies />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-currency"
          element={
            <ProtectedRoute>
              <AddCurrency />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        {/* Unknown Route */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;