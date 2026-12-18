import { Link } from "react-router";
import WorkoutShowcase from "../features/workouts/components/WorkoutShowcase";

function WorkoutPage() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Link to="/">Back</Link>

      <WorkoutShowcase />
    </div>
  );
}

export default WorkoutPage;
