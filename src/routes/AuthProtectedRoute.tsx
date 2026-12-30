import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const AuthProtectedRoute = () => {
  const { loading, isLoggedIn } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div>Loading...</div>;
  }

  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/auth" state={{ from: location.pathname }} replace />
  );
};

export default AuthProtectedRoute;