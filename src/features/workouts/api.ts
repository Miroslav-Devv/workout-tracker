import type { Workout } from "./types";
import { loadFromStorage, saveToStorage } from "../../helpers";

export const getWorkouts = (): Workout[] => {
  const data = loadFromStorage<Workout[]>("workouts", []);
  return data;
};

export const getWorkout = (id: string | undefined): Workout | null => {
  const workouts = getWorkouts();
  const workout = workouts.find((item) => {
    return item.id === id;
  });

  return workout ?? null;
};

export const setNewWorkout = (workout: Workout) => {
  const workouts = getWorkouts();
  saveToStorage("workouts", [...workouts, workout]);
};

export const updateWorkout = (updatedWorkout: Workout) => {
  const workouts = getWorkouts();

  if (!workouts.some((item) => item.id === updatedWorkout.id)) {
    throw new Error("Workout not found");
  }

  const updatedWorkouts = workouts.map((item) => {
    if (item.id === updatedWorkout.id) {
      return updatedWorkout;
    }
    return item;
  });

  saveToStorage("workouts", updatedWorkouts);
};

export const deleteWorkout = (id: string | undefined) => {
  const workouts = getWorkouts();
  const filteredWorkouts = workouts.filter((item) => {
    return item.id !== id;
  });

  saveToStorage("workouts", filteredWorkouts);
};
