import { Link, useParams } from "react-router";
import { data } from "../features/exercises/data";
import { useWorkouts } from "../features/workouts/hooks";
import { formatDate } from "../features/workouts/utils";

function ExercisePage() {
  const { id } = useParams();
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
        <h1 className="text-3xl">Failed to load data</h1>
      </div>
    );
  }

  if (!workouts.data?.length) {
    return (
      <div className="mx-auto w-full max-w-2xl p-4">
        <h1 className="text-3xl">You have not created any workouts yet</h1>
      </div>
    );
  }

  const exercise = data.find((ex) => {
    return ex.id === id;
  });

  if (!exercise) {
    return <h1>Unknow exercise</h1>;
  }

  const filteredWorkouts = workouts.data.filter((workout) => {
    return workout.exercises.some((ex) => {
      return ex.exerciseId === id;
    });
  });

  const entries = filteredWorkouts.flatMap((workout) => {
    return workout.exercises
      .filter((ex) => {
        return ex.exerciseId === id;
      })
      .flatMap((ex) => {
        return ex.sets.map((set) => {
          return {
            weight: set.weight,
            reps: set.reps,
            workoutId: workout.id,
            workoutName: workout.name,
            workoutDate: workout.date,
          };
        });
      });
  });

  if (!entries.length) {
    return <p>No sets with {exercise.name} yet</p>;
  }

  const currentRecord = {
    maxWeight: 0,
    repsOnMaxWeight: 0,
    workoutId: "",
    workoutName: "",
    workoutDate: "",
  };

  entries.forEach((entry) => {
    if (entry.weight > currentRecord.maxWeight) {
      currentRecord.maxWeight = entry.weight;
      currentRecord.repsOnMaxWeight = entry.reps;
      currentRecord.workoutId = entry.workoutId;
      currentRecord.workoutName = entry.workoutName;
      currentRecord.workoutDate = entry.workoutDate;
    }
  });

  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <h1>{exercise?.name}</h1>
      <h2>Muscle group: {exercise?.muscleGroup}</h2>
      <p>
        Your record: {currentRecord.maxWeight}kg *{" "}
        {currentRecord.repsOnMaxWeight} reps
      </p>
      <p>
        In{" "}
        <Link
          className="text-blue-500 hover:underline"
          to={`/workouts/${currentRecord.workoutId}`}
        >
          {currentRecord.workoutName}
        </Link>
        &nbsp;workout
      </p>
      <p>Record date: {formatDate(currentRecord.workoutDate)}</p>
      <hr />
      history of sets with {exercise.name}:
      <div>
        {filteredWorkouts.map((workout) => {
          return (
            <div key={workout.id}>
              <p>
                {exercise.name} sets in {workout.name} workout on{" "}
                {formatDate(workout.date)}:
              </p>
              {workout.exercises.map((ex, i) => {
                if (ex.exerciseId === id) {
                  return (
                    <div key={i}>
                      {ex.sets.map((set, i) => {
                        return (
                          <p key={i}>
                            {set.weight}kg * {set.reps}
                          </p>
                        );
                      })}
                    </div>
                  );
                }
              })}
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExercisePage;
