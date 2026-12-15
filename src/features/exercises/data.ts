import type { Exercise } from "./types";

export const data: Exercise[] = [
  { id: "bench-press", name: "Bench press", muscleGroup: "chest" },
  {
    id: "incline-dumbbell-press",
    name: "Incline dumbbell press",
    muscleGroup: "chest",
  },
  { id: "pull-ups", name: "Pull-ups", muscleGroup: "back" },
  { id: "barbell-row", name: "Barbell row", muscleGroup: "back" },
  { id: "deadlift", name: "Deadlift", muscleGroup: "back" },
  { id: "squat", name: "Barbell squat", muscleGroup: "legs" },
  { id: "leg-press", name: "Leg press", muscleGroup: "legs" },
  { id: "romanian-deadlift", name: "Romanian deadlift", muscleGroup: "legs" },
  { id: "barbell-curl", name: "Barbell curl", muscleGroup: "arms" },
  { id: "triceps-pushdown", name: "Triceps pushdown", muscleGroup: "arms" },
];
