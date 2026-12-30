import type { Workout } from "./types";
import type { WorkoutRow } from "./dbTypes";

export const getTotalVolume = (workout: Workout) => {
  const totalVolume = workout.exercises.reduce((acc, exercise) => {
    const exerciseVolume = exercise.sets.reduce((sum, set) => {
      return sum + set.reps * set.weight;
    }, 0);

    return acc + exerciseVolume;
  }, 0);

  return totalVolume;
};

export const getSets = (workout: Workout) => {
  const setsAmount = workout.exercises.reduce((acc, exercise) => {
    return exercise.sets.length + acc;
  }, 0);

  return setsAmount;
};

export const mapWorkout = (row: WorkoutRow): Workout => {
  return {
    id: row.id,
    name: row.name,
    date: row.date,
    exercises: [...row.workout_exercises]
      .sort((a, b) => a.position - b.position)
      .map((ex) => ({
        exerciseId: ex.exercise_id,
        sets: [...ex.sets]
          .sort((a, b) => a.position - b.position)
          .map((s) => ({ weight: s.weight, reps: s.reps })),
      })),
  };
};

export const isUuid = (value: string) => {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value,
  );
};

export const formatDate = (workoutDate: string) => {
  const date = Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(workoutDate));
  return date;
};
