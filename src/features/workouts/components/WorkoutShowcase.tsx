import { Link, useNavigate, useParams } from "react-router";
import { useDeleteWorkout, useWorkout } from "../hooks";
import { getTotalVolume } from "../utils";
import { data } from "../../exercises/data";
import type { WorkoutSet } from "../types";

function WorkoutShowcase() {
  const { id } = useParams<{ id: string }>();
  const query = useWorkout(id);
  const { mutate: del, isPending, isError, error } = useDeleteWorkout();
  const navigate = useNavigate();

  if (query.isLoading) {
    return <h1>Loading...</h1>;
  }

  if (query.isError) {
    return <h1>{query.error.message}</h1>;
  }

  if (!query.data) {
    return <h1>Could not find this workout</h1>;
  }

  const workout = query.data;

  const totalVolume = getTotalVolume(workout);

  const handleDelete = () => {
    const isConfirm = confirm("Delete this workout?");

    if (isConfirm) {
      del(workout.id, {
        onSuccess: () => {
          navigate("/");
        },
      });
    }
  };

  const handleEdit = () => {
    navigate(`/workouts/${workout.id}/edit`);
  };

  const date = Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(workout.date));

  return (
    <div>
      <h2>{workout.name}</h2>
      <p>{date}</p>
      <p>{totalVolume}</p>

      <ul>
        {workout.exercises.map((exercise, i) => {
          return (
            <li className="mb-2 bg-amber-100" key={i}>
              <Link to={`/exercises/${exercise.exerciseId}`}>
                {data.find((dataExercise) => {
                  return exercise.exerciseId === dataExercise.id;
                })?.name ?? "Unknown exercise"}
              </Link>
              <ul>
                {exercise.sets.map((set: WorkoutSet, i) => {
                  return (
                    <li key={i}>
                      <p>weight: {set.weight}kg</p>
                      <p>reps: {set.reps}</p>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <button onClick={handleDelete} disabled={isPending}>
        Delete
      </button>
      <button onClick={handleEdit} className="block">
        Edit
      </button>
      {isError && <h2>{error?.message}</h2>}
    </div>
  );
}

export default WorkoutShowcase;
