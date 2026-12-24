import { Outlet } from "react-router";
import Header from "./Header";
import { useUser } from "../../features/auth/hooks";
import { AuthContext } from "../../features/auth/AuthContext";

function AppLayout() {
  const { user, isLoading } = useUser();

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
