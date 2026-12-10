export type Workout = {
  id: string;
  date: string;
  name: string;
  exercises: WorkoutExercise[];
};

export type WorkoutSet = {
  weight: number;
  reps: number;
};

export type WorkoutExercise = {
  exerciseId: string;
  name: string;
  sets: WorkoutSet[];
};
