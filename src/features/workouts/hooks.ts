import type { Workout } from "./types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteWorkout,
  getWorkout,
  getWorkouts,
  setNewWorkout,
  updateWorkout,
} from "./api";

export const useWorkouts = () => {
  const mutation = useQuery({
    queryKey: ["workouts"],
    queryFn: () => {
      return getWorkouts();
    },
  });
  console.log(mutation.data);

  return mutation;
};

export const useWorkout = (id: string) => {
  const mutation = useQuery({
    queryKey: ["workouts", id],
    queryFn: () => {
      return getWorkout(id) ?? null;
    },
  });
  console.log(mutation.data);

  return mutation;
};

export const useCreateWorkout = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (workout: Workout) => {
      return setNewWorkout(workout);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });
    },
  });

  return mutation;
};

export const useUpdateWorkout = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (workout: Workout) => {
      return updateWorkout(workout);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });
    },
  });

  return mutation;
};

export const useDeleteWorkout = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: string) => {
      return deleteWorkout(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });
    },
  });

  return mutation;
};
