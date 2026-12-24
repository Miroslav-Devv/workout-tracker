import { Link } from "react-router";
import { useSignOut, useUser } from "../../features/auth/hooks";

function Header() {
  const { user } = useUser();

  const { mutate: signOut, isPending } = useSignOut();

  return (
    <div className="flex h-17 justify-between bg-blue-300">
      <Link className="hover:underline" to="/">
        Logo
      </Link>
      <div className="flex gap-2">
        <Link className="hover:underline" to="/workouts/new">
          Create workout
        </Link>
        <Link className="hover:underline" to="/exercises/:id">
          Open exercise
        </Link>
        {!user && (
          <Link className="hover:underline" to="/login">
            Login
          </Link>
        )}
        {user && (
          <button
            disabled={isPending}
            onClick={() => {
              signOut();
            }}
          >
            Sign out
          </button>
        )}
      </div>
    </div>
  );
}

export default Header;
