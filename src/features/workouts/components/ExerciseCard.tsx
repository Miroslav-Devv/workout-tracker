import { useFieldArray, useFormContext } from "react-hook-form";
import { data } from "../../exercises/data";
import type { Exercise } from "../../exercises/types";
import SetList from "./SetList";
import type { WorkoutFormSchema } from "../schemas";

type Props = {
  index: number;
  removeExercise: (index: number) => void;
};

function ExerciseCard({ index, removeExercise }: Props) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<WorkoutFormSchema>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `exercises.${index}.sets`,
  });

  return (
    <li>
      <div>
        <select {...register(`exercises.${index}.exerciseId`)}>
          {data.map((exercise: Exercise) => {
            return (
              <option key={exercise.id} value={exercise.id}>
                {exercise.name}
              </option>
            );
          })}
          <option value="">Choose exercise</option>
        </select>

        {errors.exercises?.[index]?.exerciseId?.message && (
          <h2 className="text-red-500">
            {errors.exercises[index].exerciseId.message}
          </h2>
        )}

        <SetList remove={remove} sets={fields} exerciseIndex={index} />

        {errors.exercises?.[index]?.sets?.root?.message && (
          <h2 className="text-red-500">
            {errors.exercises[index].sets.root.message}
          </h2>
        )}

        <button
          onClick={() => {
            append({ weight: 1, reps: 1 });
          }}
          type="button"
        >
          Add set
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          removeExercise(index);
        }}
        className="text-red-400"
      >
        Remove
      </button>
    </li>
  );
}

export default ExerciseCard;
