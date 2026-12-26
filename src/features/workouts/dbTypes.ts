export type SetRow = {
  id: string;
  workout_exercise_id: string;
  weight: number;
  reps: number;
  position: number;
};

export type ExerciseRow = {
  id: string;
  workout_id: string;
  exercise_id: string;
  position: number;
  sets: SetRow[];
};

export type WorkoutRow = {
  id: string;
  user_id: string;
  name: string;
  date: string;
  workout_exercises: ExerciseRow[];
};
