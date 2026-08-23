import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
import Closing from "./pages/Closing";
import ClosingHistory from "./pages/ClosingHistory";
import AppLayout from "./components/layout/AppLayout";

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>

  {/* =========================
      HOME
  ========================== */}
  <Route
    path="/"
    element={
      <Navigate
        to={isAuthenticated ? "/dashboard" : "/login"}
        replace
      />
    }
  />


  {/* =========================
      AUTH ROUTES
  ========================== */}

  {/* Login */}
  <Route
    path="/login"
    element={
      isAuthenticated ? (
        <Navigate to="/dashboard" replace />
      ) : (
        <Login />
      )
    }
  />

  {/* Register */}
  <Route
    path="/register"
    element={
      isAuthenticated ? (
        <Navigate to="/dashboard" replace />
      ) : (
        <Register />
      )
    }
  />


  {/* =========================
      PROTECTED APP
      + APP LAYOUT
  ========================== */}

  <Route
    element={
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    }
  >

    {/* Dashboard */}
    <Route
      path="/dashboard"
      element={<Dashboard />}
    />

    {/* Add Transaction */}
    <Route
      path="/transactions/add"
      element={<AddTransaction />}
    />

    {/* Transactions */}
    <Route
      path="/transactions"
      element={<Transactions />}
    />

    {/* Reports */}
    <Route
      path="/reports"
      element={<Reports />}
    />

    {/* Closing */}
    <Route
      path="/closing"
      element={<Closing />}
    />

    {/* Closing History */}
    <Route
      path="/closing-history"
      element={<ClosingHistory />}
    />

  </Route>


  {/* =========================
      404
  ========================== */}

  <Route
    path="*"
    element={
      <div>
        404 - Page Not Found
      </div>
    }
  />

</Routes>


  );
}

export default App;