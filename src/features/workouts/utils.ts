import type { Workout } from "./types";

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
