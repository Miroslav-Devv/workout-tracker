import { useCreateWorkout } from "../features/workouts/hooks";

function WorkoutFormPage() {
  const { isError, isPending } = useCreateWorkout();

  return (
    <div>
      <h1>WorkoutFormPage</h1>
      {isPending && <h2>Sending...</h2>}
      {isError && <h2>Error while pending</h2>}
    </div>
  );
}

export default WorkoutFormPage;
