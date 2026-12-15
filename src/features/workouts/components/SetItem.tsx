import { useFormContext } from "react-hook-form";
import Input from "../../../components/ui/Input";
import type { WorkoutFormSchema } from "../schemas";

type Props = {
  exerciseIndex: number;
  setIndex: number;
  remove: (setIndex: number) => void;
};

function SetItem({ exerciseIndex, setIndex, remove }: Props) {
  const {
    register,

    formState: { errors },
  } = useFormContext<WorkoutFormSchema>();

  return (
    <div className="flex gap-2">
      <p>set{setIndex + 1} </p>
      <div>
        <p>Weight:</p>
        <Input
          {...register(`exercises.${exerciseIndex}.sets.${setIndex}.weight`, {
            valueAsNumber: true,
          })}
          placeholder={"Number"}
          type="number"
        />

        {errors.exercises?.[exerciseIndex]?.sets?.[setIndex]?.weight
          ?.message && (
          <h2 className="text-red-500">
            {errors.exercises[exerciseIndex].sets[setIndex].weight.message}
          </h2>
        )}
      </div>
      <div>
        <p>Reps:</p>
        <Input
          {...register(`exercises.${exerciseIndex}.sets.${setIndex}.reps`, {
            valueAsNumber: true,
          })}
          placeholder={"Number"}
          type="number"
        />

        {errors.exercises?.[exerciseIndex]?.sets?.[setIndex]?.reps?.message && (
          <h2 className="text-red-500">
            {errors.exercises[exerciseIndex].sets[setIndex].reps.message}
          </h2>
        )}
      </div>
      <button
        onClick={() => {
          remove(setIndex);
        }}
        type="button"
      >
        ×
      </button>
    </div>
  );
}

export default SetItem;
