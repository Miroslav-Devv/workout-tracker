import { useCreateWorkout } from "../features/workouts/hooks";

function WorkoutFormPage() {
  const { mutate, isError, isPending } = useCreateWorkout();
  console.log();

  return (
    <div>
      <h1>WorkoutFormPage</h1>
      {isPending && <h2>Sending...</h2>}
      {isError && <h2>Error while pending</h2>}
      <button
        className="bg-red-500"
        onClick={() => {
          mutate({
            id: crypto.randomUUID(),
            name: "dfddf",
            date: "111111",
            exercises: [],
          });
        }}
      >
        create
      </button>
    </div>
  );
}

export default WorkoutFormPage;
