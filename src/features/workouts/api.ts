import type { Workout } from "./types";
import supabase from "../../lib/supabase";
import { isUuid, mapWorkout } from "./utils";

export const getWorkouts = async (): Promise<Workout[]> => {
  const { data, error } = await supabase
    .from("workouts")
    .select("*, workout_exercises(*, sets(*))");

  if (error) {
    throw new Error(error.message);
  }

  const workouts = data.map(mapWorkout);
  return workouts;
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

export const setNewWorkout = async (workout: Omit<Workout, "id">) => {
  const { data: createdWorkout, error: workoutError } = await supabase
    .from("workouts")
    .insert({ name: workout.name, date: workout.date })
    .select()
    .single();

  if (workoutError) {
    throw new Error(workoutError.message);
  }

  if (!createdWorkout?.id) {
    throw new Error("В созданой тренеровке в базе нету айди");
  }

  const { data: createdExs, error: exError } = await supabase
    .from("workout_exercises")
    .insert(
      workout.exercises.map((ex, i) => {
        return {
          workout_id: createdWorkout.id,
          exercise_id: ex.exerciseId,
          position: i,
        };
      }),
    )
    .select();

  if (exError) {
    throw new Error(exError.message);
  }

  if (!createdExs) {
    throw new Error("В упражнении нет айди ");
  }
  const setsToInsert = workout.exercises.flatMap((ex, i1) => {
    return ex.sets.map((set, i2) => {
      return {
        workout_exercise_id: createdExs[i1].id,
        weight: set.weight,
        reps: set.reps,
        position: i2,
      };
    });
  });

  const { data: createdSets, error: setsError } = await supabase
    .from("sets")
    .insert(setsToInsert)
    .select();

  if (setsError) {
    throw new Error(setsError.message);
  }
};

//Needs to be rewrited to supabase calls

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

export const deleteWorkout = async (id: string): Promise<null> => {
  const { error } = await supabase.from("workouts").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return null;
};
