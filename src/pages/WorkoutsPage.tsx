import { Link } from "react-router";
import WorkoutCard from "../features/workouts/components/WorkoutCard";
import { useWorkouts } from "../features/workouts/hooks";
import TestAddCard from "../features/workouts/components/TestAddCard";

function WorkoutsPage() {
  const workouts = useWorkouts();

  if (workouts.isLoading) {
    return (
      <div className="mx-auto w-full max-w-2xl p-4">
        <h1 className="text-3xl">Loading...</h1>
      </div>
    );
  }

  if (workouts.isError) {
    return (
      <div className="mx-auto w-full max-w-2xl p-4">
        <h1 className="text-3xl">Failed to get workouts list</h1>
      </div>
    );
  }

  if (!workouts.data?.length) {
    return (
      <div className="mx-auto w-full max-w-2xl p-4">
        <h1 className="text-3xl">No workouts yet</h1>
        <TestAddCard />
      </div>
    );
  }

  const sortedWorkouts = [...workouts.data].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl">Your workouts</h1>
        <Link to="/workouts/new">Create new workout</Link>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {sortedWorkouts.map((workout) => {
          return <WorkoutCard key={workout.id} workout={workout} />;
        })}
      </div>
      <TestAddCard />
    </div>
  );
}

export default WorkoutsPage;
