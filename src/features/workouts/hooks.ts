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
  const query = useQuery({
    queryKey: ["workouts"],
    queryFn: () => {
      return getWorkouts();
    },
  });

  return query;
};

export const useWorkout = (id: string | undefined) => {
  // if (!id) {
  //   throw new Error("Workout id is undefined or null");
  // }

  const query = useQuery({
    queryKey: ["workouts", id],
    queryFn: () => {
      return getWorkout(id) ?? null;
    },
  });

  return query;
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
