import { Navigate } from "react-router";
import { Outlet } from "react-router";
import { useAuthContext } from "../../features/auth/AuthContext";

function ProtectedRoute() {
  const { user, isLoading } = useAuthContext();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
