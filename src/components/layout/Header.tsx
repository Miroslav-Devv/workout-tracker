import { Link } from "react-router";

function Header() {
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
        <Link className="hover:underline" to="/login">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Header;
