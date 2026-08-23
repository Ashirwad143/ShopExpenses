import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Authentication check complete hone tak wait
  if (loading) {
    return <div>Loading...</div>;
  }

  // Login nahi hai → Login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Login hai → requested page
  return children;
};

export default ProtectedRoute;