import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const GuestProtectedRoute = () => {
  const { loading, isLoggedIn } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return isLoggedIn ? <Navigate to="/feed" replace /> : <Outlet />;
};

export default GuestProtectedRoute;