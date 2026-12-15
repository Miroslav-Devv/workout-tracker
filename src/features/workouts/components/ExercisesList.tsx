import { useFieldArray, useFormContext } from "react-hook-form";
import ExerciseCard from "./ExerciseCard.tsx";
import type { WorkoutFormSchema } from "../schemas.ts";

function ExercisesList() {
  const {
    control,
    formState: { errors },
  } = useFormContext<WorkoutFormSchema>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "exercises",
  });

  return (
    <div>
      <ul>
        {fields.map((exercise, index) => {
          return (
            <ExerciseCard
              key={exercise.id}
              index={index}
              removeExercise={remove}
            />
          );
        })}
      </ul>
      {errors.exercises?.root?.message && (
        <h2 className="text-red-500">{errors.exercises.root.message}</h2>
      )}
      <button
        type="button"
        onClick={() => {
          return append({ exerciseId: "", sets: [{ weight: 1, reps: 1 }] });
        }}
      >
        Add exercise
      </button>
    </div>
  );
}

export default ExercisesList;
