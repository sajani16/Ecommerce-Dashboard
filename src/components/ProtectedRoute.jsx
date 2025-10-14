import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  // no user go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // show the page
  return children;
}
