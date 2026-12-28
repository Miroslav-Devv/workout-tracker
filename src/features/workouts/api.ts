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
): Promise<Workout | null> => {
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

const insertExercisesAndSets = async (
  workout: Omit<Workout, "id">,
  workoutId: string,
) => {
  const { data: insertedExercises, error: exercisesError } = await supabase
    .from("workout_exercises")
    .insert(
      workout.exercises.map((ex, i) => {
        return {
          workout_id: workoutId,
          exercise_id: ex.exerciseId,
          position: i,
        };
      }),
    )
    .select();

  if (exercisesError) {
    throw new Error(exercisesError.message);
  }

  if (!insertedExercises) {
    throw new Error("В упражнении нет айди ");
  }

  const setsToInsert = workout.exercises.flatMap((ex, i1) => {
    return ex.sets.map((set, i2) => {
      return {
        workout_exercise_id: insertedExercises[i1].id,
        weight: set.weight,
        reps: set.reps,
        position: i2,
      };
    });
  });

  const { error: setsError } = await supabase.from("sets").insert(setsToInsert);

  if (setsError) {
    throw new Error(setsError.message);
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

  await insertExercisesAndSets(workout, createdWorkout.id);
};

export const updateWorkout = async (workout: Workout) => {
  const { data: updatedWorkout, error: updatedError } = await supabase
    .from("workouts")
    .update({ name: workout.name, date: workout.date })
    .select()
    .eq("id", workout.id)
    .single();

  if (updatedError) {
    throw new Error(updatedError.message);
  }

  const { error: deleteError } = await supabase
    .from("workout_exercises")
    .delete()
    .eq("workout_id", workout.id);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  await insertExercisesAndSets(workout, updatedWorkout.id);
};

export const deleteWorkout = async (id: string): Promise<null> => {
  const { error } = await supabase.from("workouts").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return null;
};
