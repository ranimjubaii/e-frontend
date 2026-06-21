import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();


  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2 fw-bold text-muted">Verifying Admin Session...</p>
        </div>
      </div>
    );
  }
  const isAdmin = user && user.role && user.role.toLowerCase() === "admin";

  if (isAdmin) {
    return children; 
  }
  console.warn("AdminRoute: Access Denied. Redirecting to login.");
  return <Navigate to="/login" replace />;
}