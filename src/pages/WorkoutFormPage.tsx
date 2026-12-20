import { useParams } from "react-router";
import WorkoutForm from "../features/workouts/components/WorkoutForm";
import { useWorkout } from "../features/workouts/hooks";

function WorkoutFormPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isPending: isGetPending, isError: isGetError } = useWorkout(id);

  const defaultValues = data ?? {
    name: "",
    date: "",
    exercises: [
      {
        exerciseId: "bench-press",
        sets: [
          {
            weight: 1,
            reps: 1,
          },
        ],
      },
    ],
  };

  if (isGetPending) {
    return <h1 className="text-2xl text-blue-700">Loading...</h1>;
  }

  if (isGetError) {
    return (
      <h1 className="text-2xl text-red-700">Error while getting a workout</h1>
    );
  }

  if (id && !data) {
    return <h2 className="text-2xl">Could not find this workout</h2>;
  }

  return (
    <div>
      <h1>{data ? "Edit workout" : "New workout"}</h1>

      <WorkoutForm key={id ?? "new"} id={id} defaultValues={defaultValues} />
    </div>
  );
}

export default WorkoutFormPage;
