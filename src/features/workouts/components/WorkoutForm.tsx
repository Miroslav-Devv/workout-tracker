import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import ExercisesList from "./ExercisesList";

import type { WorkoutFormSchema } from "../schemas";
import { workoutSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../components/ui/Input";
import { useCreateWorkout, useUpdateWorkout } from "../hooks";
import { useNavigate } from "react-router";

type Props = {
  id?: string | undefined;
  defaultValues: WorkoutFormSchema;
};

function WorkoutForm({ id, defaultValues }: Props) {
  const navigate = useNavigate();
  const {
    mutate: create,
    isError: isCreateError,
    isPending: isCreatePending,
  } = useCreateWorkout();

  const {
    mutate: update,
    isError: isUpdateError,
    isPending: isUpdatePending,
  } = useUpdateWorkout();

  const methods = useForm<WorkoutFormSchema>({
    resolver: zodResolver(workoutSchema),
    defaultValues: defaultValues,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<WorkoutFormSchema> = (submitData) => {
    if (id) {
      update(
        {
          ...submitData,
          id: id,
        },
        {
          onSuccess() {
            navigate(`/workouts/${id}`);
          },
        },
      );
      return;
    }
    create(
      {
        id: crypto.randomUUID(),
        name: submitData.name,
        date: submitData.date,
        exercises: submitData.exercises,
      },
      {
        onSuccess() {
          navigate("/");
        },
      },
    );
  };

  const onCancel = () => {
    if (id) {
      navigate(`/workouts/${id}`);
    }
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
        <button
          type="submit"
          className="bg-green-400"
          disabled={isCreatePending || isUpdatePending}
        >
          Save
        </button>

        {(isCreateError || isUpdateError) && (
          <h2 className="text-2xl text-red-700">Could not save your workout</h2>
        )}
      </form>
    </FormProvider>
  );
}

export default WorkoutForm;
