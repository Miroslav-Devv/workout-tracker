import { Navigate } from "react-router";
import { useUser } from "../../features/auth/hooks";
import { Outlet } from "react-router";

function ProtectedRoute() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
