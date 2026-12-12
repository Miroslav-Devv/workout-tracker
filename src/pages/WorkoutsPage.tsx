import { useWorkouts } from "../features/workouts/hooks";

function WorkoutsPage() {
  const workouts = useWorkouts();

  if (workouts.isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!workouts.data?.length) {
    return <h1>No workouts yet</h1>;
  }

  return <div></div>;
}

export default WorkoutsPage;
