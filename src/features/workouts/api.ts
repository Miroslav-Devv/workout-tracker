import type { Workout } from "./types";
import supabase from "../../lib/supabase";
import { isUuid, mapWorkout } from "./utils";

export const getWorkouts = async (): Promise<Workout[] | undefined> => {
  const { data, error } = await supabase
    .from("workouts")
    .select("*, workout_exercises(*, sets(*))");

  if (data) {
    const workouts = data.map(mapWorkout);
    return workouts;
  }
  if (error) {
    throw new Error(error.message);
  }
};

export const getWorkout = async (
  id: string | undefined,
): Promise<Workout | null | undefined> => {
  if (!id || !isUuid(id)) {
    return null;
  }

  const { data, error } = await supabase
    .from("workouts")
    .select("*, workout_exercises(*, sets(*))")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (data) {
    return mapWorkout(data);
  } else {
    return null;
  }
};

//Needs to be rewrited to supabase calls

export const setNewWorkout = (workout: Workout) => {
  // const workouts = getWorkouts();
  // saveToStorage("workouts", [...workouts, workout]);
};

export const updateWorkout = (updatedWorkout: Workout) => {
  // const workouts = getWorkouts();

  // if (!workouts.some((item) => item.id === updatedWorkout.id)) {
  //   throw new Error("Workout not found");
  // }

  // const updatedWorkouts = workouts.map((item) => {
  //   if (item.id === updatedWorkout.id) {
  //     return updatedWorkout;
  //   }
  //   return item;
  // });

  // saveToStorage("workouts", updatedWorkouts);
};

export const deleteWorkout = (id: string | undefined) => {
  // const workouts = getWorkouts();
  // const filteredWorkouts = workouts.filter((item) => {
  //   return item.id !== id;
  // });

  // saveToStorage("workouts", filteredWorkouts);
};
