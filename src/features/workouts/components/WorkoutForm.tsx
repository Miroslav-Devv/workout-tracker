import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import ExercisesList from "./ExercisesList";

import type { WorkoutFormSchema } from "../schemas";
import { workoutSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../components/ui/Input";
import { useCreateWorkout } from "../hooks";
import { useNavigate } from "react-router";

function WorkoutForm() {
  const navigate = useNavigate();
  const { mutate: create, isError, isPending } = useCreateWorkout();

  const methods = useForm<WorkoutFormSchema>({
    resolver: zodResolver(workoutSchema),
    defaultValues: {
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
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<WorkoutFormSchema> = (data) => {
    create(
      {
        id: crypto.randomUUID(),
        name: data.name,
        date: data.date,
        exercises: data.exercises,
      },
      {
        onSuccess() {
          navigate("/");
        },
      },
    );
  };

  const onCancel = () => {
    navigate("/");
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input {...register("name")} placeholder="Enter workout name" />
        {errors.name && <h2 className="text-red-500">{errors.name.message}</h2>}
        <Input
          {...register("date")}
          type="date"
          placeholder="Enter workout date"
        />
        {errors.date && <h2 className="text-red-500">{errors.date.message}</h2>}

        <ExercisesList />
        <button type="button" className="bg-red-400" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="bg-green-400" disabled={isPending}>
          Save
        </button>

        {isError && (
          <h2 className="text-2xl text-red-700">Could not save your workout</h2>
        )}
      </form>
    </FormProvider>
  );
}

export default WorkoutForm;
