import { Outlet } from "react-router";
import Header from "./Header";
import { AuthContext } from "../../features/auth/AuthContext";
import { useAuthSubscription } from "../../features/auth/hooks";

function AppLayout() {
  const { user, isLoading } = useAuthSubscription();

  return (
    <div>
      <AuthContext.Provider value={{ user, isLoading }}>
        <Header />
        <main className="pt-10">
          <Outlet />
        </main>
      </AuthContext.Provider>
    </div>
  );
}

export default AppLayout;
